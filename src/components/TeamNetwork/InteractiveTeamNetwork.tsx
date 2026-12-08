import React, { useRef, useEffect, useState, useCallback } from 'react';
import { TEAM_MEMBERS, TeamMember } from '../../data/team';
import { Sparkles, X, Github, Linkedin, Mail, ExternalLink, Network } from 'lucide-react';

interface InteractiveTeamNetworkProps {
  onSelectMember: (member: TeamMember) => void;
  selectedMemberId?: string;
}

interface NodeSimulation {
  id: string;
  name: string;
  role: string;
  photo: string;
  team: string;
  baseX: number;
  baseY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  connectedTo: string[];
}

export const InteractiveTeamNetwork: React.FC<InteractiveTeamNetworkProps> = ({
  onSelectMember,
  selectedMemberId,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const [hoveredNode, setHoveredNode] = useState<NodeSimulation | null>(null);
  const pointerPosRef = useRef<{ x: number; y: number; active: boolean }>({
    x: -9999,
    y: -9999,
    active: false,
  });

  // Color mapping by domain
  const domainColors: Record<string, string> = {
    'Core Leadership': '#172D29',
    'Software Engineering': '#315B4C',
    'Machine Learning': '#B8ADEA',
    'Hardware & Robotics': '#F1C8A8',
    'Design & Creative': '#A9C9B2',
  };

  // Build simulation nodes
  const nodesRef = useRef<NodeSimulation[]>([]);

  const initNodes = useCallback((width: number, height: number) => {
    const cx = width / 2;
    const cy = height / 2;
    const isMobile = width < 768;
    const scale = isMobile ? Math.min(width, height) * 0.42 : Math.min(width, height) * 0.38;

    nodesRef.current = TEAM_MEMBERS.map((m, idx) => {
      // Radial distribution around center
      const angle = (idx / TEAM_MEMBERS.length) * Math.PI * 2 + (idx % 2 === 0 ? 0.2 : -0.15);
      const dist = scale * (0.65 + (idx % 3) * 0.25);
      const bx = cx + Math.cos(angle) * dist;
      const by = cy + Math.sin(angle) * dist;

      return {
        id: m.id,
        name: m.name,
        role: m.role,
        photo: m.photo,
        team: m.team,
        baseX: bx,
        baseY: by,
        x: bx,
        y: by,
        vx: 0,
        vy: 0,
        radius: isMobile ? 18 : 24,
        color: domainColors[m.team] || '#A9C9B2',
        connectedTo: m.connectedTo,
      };
    });
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 800);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 550);

    initNodes(width, height);

    const handleResize = () => {
      if (!canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
      initNodes(width, height);
    };

    window.addEventListener('resize', handleResize);

    // Preload avatars into memory for smooth canvas pattern drawing
    const imageCache: Record<string, HTMLImageElement> = {};
    TEAM_MEMBERS.forEach((m) => {
      const img = new Image();
      img.src = m.photo;
      imageCache[m.id] = img;
    });

    let time = 0;

    // Simulation render loop
    const render = () => {
      time += 0.015;
      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;
      const pointer = pointerPosRef.current;

      // 1. Draw Central Hub (TECHNOVATION)
      const centerPulse = 1 + Math.sin(time * 2) * 0.04;
      const centerRadius = (width < 768 ? 32 : 44) * centerPulse;

      // Outer glow
      const gradGlow = ctx.createRadialGradient(cx, cy, centerRadius * 0.5, cx, cy, centerRadius * 2.2);
      gradGlow.addColorStop(0, 'rgba(169, 201, 178, 0.4)');
      gradGlow.addColorStop(1, 'rgba(245, 243, 235, 0)');
      ctx.fillStyle = gradGlow;
      ctx.beginPath();
      ctx.arc(cx, cy, centerRadius * 2.2, 0, Math.PI * 2);
      ctx.fill();

      // Hub Body
      ctx.fillStyle = '#172D29';
      ctx.beginPath();
      ctx.arc(cx, cy, centerRadius, 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = 'rgba(169, 201, 178, 0.8)';
      ctx.stroke();

      // Center text
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 9px "Space Grotesk", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('TECHNOVATION', cx, cy - 4);
      ctx.fillStyle = '#A9C9B2';
      ctx.font = '7px Inter, sans-serif';
      ctx.fillText('CORE HUB', cx, cy + 7);

      // 2. Physics Update for Member Nodes
      nodesRef.current.forEach((node, i) => {
        // Natural gentle floating drift
        const floatX = Math.sin(time + i * 1.5) * 6;
        const floatY = Math.cos(time * 0.8 + i) * 6;

        let targetX = node.baseX + floatX;
        let targetY = node.baseY + floatY;

        // Pointer proximity attraction
        if (pointer.active) {
          const dx = pointer.x - node.x;
          const dy = pointer.y - node.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 180 && dist > 1) {
            const force = (1 - dist / 180) * 22;
            targetX += (dx / dist) * force;
            targetY += (dy / dist) * force;
          }
        }

        // If selected, gently drift towards center
        if (selectedMemberId === node.id) {
          targetX = cx + (node.baseX - cx) * 0.4;
          targetY = cy + (node.baseY - cy) * 0.4;
        }

        // Spring ease towards target
        node.vx = (targetX - node.x) * 0.1;
        node.vy = (targetY - node.y) * 0.1;
        node.x += node.vx;
        node.y += node.vy;
      });

      // 3. Draw Connecting Filaments
      nodesRef.current.forEach((node) => {
        const isHovered = hoveredNode?.id === node.id;
        const isSelected = selectedMemberId === node.id;

        // Line to Central Core
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(node.x, node.y);
        ctx.strokeStyle = isSelected
          ? '#172D29'
          : isHovered
          ? 'rgba(49, 91, 76, 0.7)'
          : 'rgba(23, 45, 41, 0.14)';
        ctx.lineWidth = isSelected ? 2.5 : isHovered ? 1.8 : 1;
        if (isSelected || isHovered) {
          ctx.setLineDash([4, 4]);
        } else {
          ctx.setLineDash([]);
        }
        ctx.stroke();

        // Lines to Connected Peer Nodes
        node.connectedTo.forEach((peerId) => {
          const peer = nodesRef.current.find((n) => n.id === peerId);
          if (peer) {
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            // Gentle curved bezier line
            const midX = (node.x + peer.x) / 2 + (node.y - peer.y) * 0.15;
            const midY = (node.y + peer.y) / 2 + (peer.x - node.x) * 0.15;
            ctx.quadraticCurveTo(midX, midY, peer.x, peer.y);
            ctx.strokeStyle =
              isSelected || selectedMemberId === peer.id
                ? 'rgba(184, 173, 234, 0.8)'
                : 'rgba(23, 45, 41, 0.08)';
            ctx.lineWidth = isSelected ? 2 : 0.8;
            ctx.setLineDash([]);
            ctx.stroke();
          }
        });
      });

      // 4. Draw Member Nodes
      nodesRef.current.forEach((node) => {
        const isHovered = hoveredNode?.id === node.id;
        const isSelected = selectedMemberId === node.id;
        const radius = isSelected ? node.radius * 1.3 : isHovered ? node.radius * 1.15 : node.radius;

        // Ambient glow when hovered/selected
        if (isHovered || isSelected) {
          ctx.fillStyle = isSelected ? 'rgba(184, 173, 234, 0.4)' : 'rgba(169, 201, 178, 0.4)';
          ctx.beginPath();
          ctx.arc(node.x, node.y, radius + 8, 0, Math.PI * 2);
          ctx.fill();
        }

        // Clip circular photo
        ctx.save();
        ctx.beginPath();
        ctx.arc(node.x, node.y, radius, 0, Math.PI * 2);
        ctx.clip();

        const img = imageCache[node.id];
        if (img && img.complete) {
          ctx.drawImage(img, node.x - radius, node.y - radius, radius * 2, radius * 2);
        } else {
          ctx.fillStyle = node.color;
          ctx.fill();
        }
        ctx.restore();

        // Node Ring Border
        ctx.beginPath();
        ctx.arc(node.x, node.y, radius, 0, Math.PI * 2);
        ctx.strokeStyle = isSelected ? '#172D29' : isHovered ? '#315B4C' : 'rgba(255, 255, 255, 0.9)';
        ctx.lineWidth = isSelected ? 3.5 : isHovered ? 2.5 : 2;
        ctx.stroke();

        // Floating Name Pill
        ctx.fillStyle = isSelected ? '#172D29' : 'rgba(255, 255, 255, 0.88)';
        const text = node.name.split(' ')[0];
        ctx.font = '600 10px "Space Grotesk", sans-serif';
        const textWidth = ctx.measureText(text).width;
        const pillW = textWidth + 12;
        const pillH = 16;
        const pillX = node.x - pillW / 2;
        const pillY = node.y + radius + 4;

        ctx.beginPath();
        ctx.roundRect(pillX, pillY, pillW, pillH, 8);
        ctx.fill();
        ctx.strokeStyle = 'rgba(23, 45, 41, 0.12)';
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.fillStyle = isSelected ? '#FFFFFF' : '#172D29';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(text, node.x, pillY + pillH / 2);
      });

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, [initNodes, hoveredNode, selectedMemberId]);

  // Pointer move / hover detection
  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    pointerPosRef.current = { x, y, active: true };

    // Check hit test against nodes
    const hit = nodesRef.current.find((n) => {
      const dx = x - n.x;
      const dy = y - n.y;
      return Math.sqrt(dx * dx + dy * dy) <= n.radius + 6;
    });

    setHoveredNode(hit || null);
    canvas.style.cursor = hit ? 'pointer' : 'default';
  };

  const handlePointerLeave = () => {
    pointerPosRef.current.active = false;
    setHoveredNode(null);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const hit = nodesRef.current.find((n) => {
      const dx = x - n.x;
      const dy = y - n.y;
      return Math.sqrt(dx * dx + dy * dy) <= n.radius + 8;
    });

    if (hit) {
      const fullMember = TEAM_MEMBERS.find((m) => m.id === hit.id);
      if (fullMember) onSelectMember(fullMember);
    }
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[460px] sm:h-[580px] rounded-3xl bg-canvas border border-clubBorder shadow-inner overflow-hidden flex items-center justify-center select-none"
    >
      {/* Canvas */}
      <canvas
        ref={canvasRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onPointerDown={handlePointerDown}
        className="w-full h-full block"
      />

      {/* Floating Network Hint */}
      <div className="absolute bottom-4 left-6 pointer-events-none flex items-center gap-2 bg-paper/80 backdrop-blur-sm px-3.5 py-1.5 rounded-full border border-clubBorder text-[10px] font-mono text-muted shadow-xs">
        <Sparkles className="w-3 h-3 text-forest" />
        <span>HOVER FOR PROXIMITY ATTRACTION // CLICK NODE TO EXAMINE PROFILE</span>
      </div>

      <div className="absolute top-4 right-6 pointer-events-none hidden sm:flex items-center gap-2 text-[10px] font-mono text-forest bg-sage/20 border border-sage/40 px-3 py-1 rounded-full">
        <Network className="w-3.5 h-3.5" />
        <span>TOPOLOGY: RADIAL MULTI-POD</span>
      </div>
    </div>
  );
};
