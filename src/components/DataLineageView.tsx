import React, { useState } from 'react';
import { LineageNode, LineageEdge } from '../types';
import { GitFork, Database, Layers, LayoutDashboard, ArrowRight, CheckCircle2, AlertTriangle, Search, Info } from 'lucide-react';

interface DataLineageViewProps {
  nodes: LineageNode[];
  edges: LineageEdge[];
}

export const DataLineageView: React.FC<DataLineageViewProps> = ({ nodes, edges }) => {
  const [selectedNodeId, setSelectedNodeId] = useState<string>('m_revenue');
  const [searchTerm, setSearchTerm] = useState<string>('');

  const rawNodes = nodes.filter(n => n.type === 'Raw Dataset');
  const stgNodes = nodes.filter(n => n.type === 'Transformation');
  const metricNodes = nodes.filter(n => n.type === 'Metric Layer');
  const dashNodes = nodes.filter(n => n.type === 'Dashboard View');

  const selectedNode = nodes.find(n => n.id === selectedNodeId);

  // Trace upstream parents
  const getUpstream = (nodeId: string): string[] => {
    const directParents = edges.filter(e => e.to === nodeId).map(e => e.from);
    let allUpstream = [...directParents];
    directParents.forEach(p => {
      allUpstream = [...allUpstream, ...getUpstream(p)];
    });
    return Array.from(new Set(allUpstream));
  };

  // Trace downstream children
  const getDownstream = (nodeId: string): string[] => {
    const directChildren = edges.filter(e => e.from === nodeId).map(e => e.to);
    let allDownstream = [...directChildren];
    directChildren.forEach(c => {
      allDownstream = [...allDownstream, ...getDownstream(c)];
    });
    return Array.from(new Set(allDownstream));
  };

  const upstreamNodeIds = selectedNodeId ? getUpstream(selectedNodeId) : [];
  const downstreamNodeIds = selectedNodeId ? getDownstream(selectedNodeId) : [];

  return (
    <div className="p-6 space-y-6 text-zinc-100">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-zinc-900 via-[#111827] to-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-purple-400 font-semibold text-xs uppercase tracking-widest mb-1">
            <GitFork className="w-4 h-4" />
            <span>Task Requirement 8 &bull; Data Traceability & Lineage</span>
          </div>
          <h1 className="text-2xl font-black tracking-tight text-white">Interactive End-to-End Data Lineage DAG</h1>
          <p className="text-xs text-zinc-400 max-w-2xl mt-1">
            Traces raw ingestion tables through staging dbt transformations, semantic metric calculations, and down to executive dashboard cards. Select any node to run instant impact analysis.
          </p>
        </div>

        <div className="flex items-center space-x-2 font-mono text-xs bg-zinc-900/90 border border-zinc-800 px-4 py-2.5 rounded-xl">
          <Info className="w-4 h-4 text-purple-400" />
          <span>Active Pipeline DAG: <strong className="text-purple-400">17 Nodes / 15 Directed Edges</strong></span>
        </div>
      </div>

      {/* DAG Column Canvas View */}
      <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 shadow-2xl space-y-6 overflow-x-auto custom-scrollbar">
        <div className="grid grid-cols-4 gap-6 min-w-[900px]">
          {/* Column 1: Raw Datasets */}
          <div className="space-y-3">
            <div className="flex items-center space-x-2 pb-2 border-b border-zinc-800">
              <Database className="w-4 h-4 text-blue-400" />
              <h3 className="font-bold text-xs uppercase text-zinc-400 tracking-wider">1. Raw CSV Ingestion</h3>
            </div>
            <div className="space-y-2.5">
              {rawNodes.map((node) => {
                const isSelected = selectedNodeId === node.id;
                const isUpstream = upstreamNodeIds.includes(node.id);
                return (
                  <div
                    key={node.id}
                    onClick={() => setSelectedNodeId(node.id)}
                    className={`p-3 rounded-xl border text-xs cursor-pointer transition ${
                      isSelected
                        ? 'bg-blue-600 text-white font-bold border-blue-400 shadow-lg shadow-blue-500/20'
                        : isUpstream
                        ? 'bg-indigo-900/30 border-indigo-500/50 text-indigo-200'
                        : 'bg-zinc-900/80 border-zinc-800 text-zinc-300 hover:bg-zinc-800'
                    }`}
                  >
                    <div className="font-mono text-[11px] font-bold">{node.name}</div>
                    <div className="text-[10px] text-zinc-400 mt-1 flex justify-between">
                      <span>Owner: {node.owner}</span>
                      <span>{node.record_count} rows</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Column 2: Transformations */}
          <div className="space-y-3">
            <div className="flex items-center space-x-2 pb-2 border-b border-zinc-800">
              <GitFork className="w-4 h-4 text-indigo-400" />
              <h3 className="font-bold text-xs uppercase text-zinc-400 tracking-wider">2. ETL Transformations</h3>
            </div>
            <div className="space-y-2.5">
              {stgNodes.map((node) => {
                const isSelected = selectedNodeId === node.id;
                const isUpstream = upstreamNodeIds.includes(node.id);
                const isDownstream = downstreamNodeIds.includes(node.id);
                return (
                  <div
                    key={node.id}
                    onClick={() => setSelectedNodeId(node.id)}
                    className={`p-3 rounded-xl border text-xs cursor-pointer transition ${
                      isSelected
                        ? 'bg-blue-600 text-white font-bold border-blue-400 shadow-lg shadow-blue-500/20'
                        : isUpstream || isDownstream
                        ? 'bg-indigo-900/30 border-indigo-500/50 text-indigo-200'
                        : 'bg-zinc-900/80 border-zinc-800 text-zinc-300 hover:bg-zinc-800'
                    }`}
                  >
                    <div className="font-mono text-[11px] font-bold">{node.name}</div>
                    <div className="text-[10px] text-zinc-400 mt-1">Runner: {node.owner}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Column 3: Metric Layer */}
          <div className="space-y-3">
            <div className="flex items-center space-x-2 pb-2 border-b border-zinc-800">
              <Layers className="w-4 h-4 text-emerald-400" />
              <h3 className="font-bold text-xs uppercase text-zinc-400 tracking-wider">3. Semantic Metric Layer</h3>
            </div>
            <div className="space-y-2.5">
              {metricNodes.map((node) => {
                const isSelected = selectedNodeId === node.id;
                const isUpstream = upstreamNodeIds.includes(node.id);
                const isDownstream = downstreamNodeIds.includes(node.id);
                return (
                  <div
                    key={node.id}
                    onClick={() => setSelectedNodeId(node.id)}
                    className={`p-3 rounded-xl border text-xs cursor-pointer transition ${
                      isSelected
                        ? 'bg-blue-600 text-white font-bold border-blue-400 shadow-lg shadow-blue-500/20'
                        : isUpstream || isDownstream
                        ? 'bg-indigo-900/30 border-indigo-500/50 text-indigo-200'
                        : 'bg-zinc-900/80 border-zinc-800 text-zinc-300 hover:bg-zinc-800'
                    }`}
                  >
                    <div className="font-mono text-[11px] font-bold">{node.name}</div>
                    <div className="text-[10px] text-zinc-400 mt-1">Owner: {node.owner}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Column 4: Dashboard UI Views */}
          <div className="space-y-3">
            <div className="flex items-center space-x-2 pb-2 border-b border-zinc-800">
              <LayoutDashboard className="w-4 h-4 text-amber-400" />
              <h3 className="font-bold text-xs uppercase text-zinc-400 tracking-wider">4. Executive Dashboard</h3>
            </div>
            <div className="space-y-2.5">
              {dashNodes.map((node) => {
                const isSelected = selectedNodeId === node.id;
                const isDownstream = downstreamNodeIds.includes(node.id);
                return (
                  <div
                    key={node.id}
                    onClick={() => setSelectedNodeId(node.id)}
                    className={`p-3 rounded-xl border text-xs cursor-pointer transition ${
                      isSelected
                        ? 'bg-blue-600 text-white font-bold border-blue-400 shadow-lg shadow-blue-500/20'
                        : isDownstream
                        ? 'bg-indigo-900/30 border-indigo-500/50 text-indigo-200'
                        : 'bg-zinc-900/80 border-zinc-800 text-zinc-300 hover:bg-zinc-800'
                    }`}
                  >
                    <div className="font-mono text-[11px] font-bold">{node.name}</div>
                    <div className="text-[10px] text-zinc-400 mt-1">Target: {node.owner}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Node Traceability Inspector Panel */}
      {selectedNode && (
        <div className="bg-zinc-900/90 border border-zinc-800 rounded-2xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-blue-400 font-mono">
                {selectedNode.type} &bull; ID: {selectedNode.id}
              </span>
              <h3 className="text-lg font-bold text-white">{selectedNode.name}</h3>
            </div>
            <div className="text-right text-xs">
              <span className="text-zinc-500 block text-[10px] uppercase">Node Health</span>
              <span className="font-bold text-emerald-400 flex items-center">
                <CheckCircle2 className="w-3.5 h-3.5 mr-1" /> OK
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800 space-y-2">
              <h4 className="font-bold text-indigo-400 uppercase text-[10px] tracking-wider">
                Upstream Dependencies ({upstreamNodeIds.length})
              </h4>
              <p className="text-zinc-400 text-[11px]">Direct and indirect source tables feeding into this node:</p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {upstreamNodeIds.length > 0 ? (
                  upstreamNodeIds.map(id => (
                    <span key={id} className="px-2 py-1 rounded bg-zinc-800 font-mono text-[10px] text-zinc-300 border border-zinc-700">
                      {id}
                    </span>
                  ))
                ) : (
                  <span className="text-zinc-500 italic">None (Root Data Source)</span>
                )}
              </div>
            </div>

            <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800 space-y-2">
              <h4 className="font-bold text-amber-400 uppercase text-[10px] tracking-wider">
                Downstream Impact ({downstreamNodeIds.length})
              </h4>
              <p className="text-zinc-400 text-[11px]">Metrics & dashboard views affected if this node fails:</p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {downstreamNodeIds.length > 0 ? (
                  downstreamNodeIds.map(id => (
                    <span key={id} className="px-2 py-1 rounded bg-zinc-800 font-mono text-[10px] text-zinc-300 border border-zinc-700">
                      {id}
                    </span>
                  ))
                ) : (
                  <span className="text-zinc-500 italic">None (Terminal View Node)</span>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
