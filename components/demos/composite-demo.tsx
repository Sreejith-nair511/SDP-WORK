'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, Folder, FolderOpen, FileText, Image, FileCode, Trash2 } from 'lucide-react';

interface FileNode {
  id: string;
  name: string;
  type: 'file' | 'folder';
  size: number;
  fileType?: 'doc' | 'img' | 'code';
  children?: FileNode[];
  expanded?: boolean;
}

const initialFileSystem: FileNode = {
  id: 'root',
  name: 'Projects',
  type: 'folder',
  size: 0,
  expanded: true,
  children: [
    {
      id: 'docs',
      name: 'Documents',
      type: 'folder',
      size: 0,
      expanded: false,
      children: [
        { id: 'resume', name: 'Resume.pdf', type: 'file', size: 2.1, fileType: 'doc' },
        { id: 'cover', name: 'CoverLetter.docx', type: 'file', size: 1.5, fileType: 'doc' },
      ],
    },
    {
      id: 'imgs',
      name: 'Images',
      type: 'folder',
      size: 0,
      expanded: false,
      children: [
        { id: 'beach', name: 'beach.jpg', type: 'file', size: 4.5, fileType: 'img' },
        { id: 'sunset', name: 'sunset.png', type: 'file', size: 3.2, fileType: 'img' },
      ],
    },
    {
      id: 'src',
      name: 'Source',
      type: 'folder',
      size: 0,
      expanded: false,
      children: [
        { id: 'main', name: 'main.ts', type: 'file', size: 0.8, fileType: 'code' },
        { id: 'utils', name: 'utils.ts', type: 'file', size: 0.4, fileType: 'code' },
      ],
    },
    { id: 'readme', name: 'README.md', type: 'file', size: 0.5, fileType: 'doc' },
  ],
};

const calculateSize = (node: FileNode): number => {
  if (node.type === 'file') return node.size;
  return (node.children || []).reduce((sum, child) => sum + calculateSize(child), 0);
};

const countFiles = (node: FileNode): number => {
  if (node.type === 'file') return 1;
  return (node.children || []).reduce((sum, child) => sum + countFiles(child), 0);
};

const FILE_ICONS = {
  doc: <FileText className="w-4 h-4 text-blue-400" />,
  img: <Image className="w-4 h-4 text-purple-400" />,
  code: <FileCode className="w-4 h-4 text-emerald-400" />,
};

const SIZE_COLORS = ['bg-accent', 'bg-secondary', 'bg-emerald-500', 'bg-purple-500'];

export function CompositeDemo() {
  const [fileSystem, setFileSystem] = useState(initialFileSystem);
  const [deletedId, setDeletedId] = useState<string | null>(null);

  const toggleFolder = (nodeId: string) => {
    const toggle = (node: FileNode): FileNode => {
      if (node.id === nodeId && node.type === 'folder') {
        return { ...node, expanded: !node.expanded };
      }
      if (node.children) {
        return { ...node, children: node.children.map(toggle) };
      }
      return node;
    };
    setFileSystem(toggle(fileSystem));
  };

  const deleteNode = (nodeId: string) => {
    setDeletedId(nodeId);
    setTimeout(() => {
      const remove = (node: FileNode): FileNode => ({
        ...node,
        children: node.children
          ?.filter((c) => c.id !== nodeId)
          .map(remove),
      });
      setFileSystem(remove(fileSystem));
      setDeletedId(null);
    }, 400);
  };

  const totalSize = calculateSize(fileSystem);
  const totalFiles = countFiles(fileSystem);

  const FileItem = ({ node, level = 0 }: { node: FileNode; level?: number }) => {
    const isFile = node.type === 'file';
    const size = calculateSize(node);
    const sizePercent = (size / totalSize) * 100;

    return (
      <AnimatePresence>
        {deletedId !== node.id && (
          <motion.div
            initial={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0, marginBottom: 0 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div
              whileHover={{ backgroundColor: 'hsl(var(--accent) / 0.08)' }}
              className="group flex items-center gap-2 px-3 py-1.5 rounded-lg cursor-pointer smooth-transition"
              style={{ paddingLeft: `${(level + 1) * 1.2 + 0.75}rem` }}
              onClick={() => !isFile && toggleFolder(node.id)}
            >
              {/* Expand arrow */}
              {!isFile ? (
                <motion.div
                  animate={{ rotate: node.expanded ? 90 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex-shrink-0"
                >
                  <ChevronRight className="w-3.5 h-3.5 text-muted-foreground" />
                </motion.div>
              ) : (
                <div className="w-3.5 flex-shrink-0" />
              )}

              {/* Icon */}
              <div className="flex-shrink-0">
                {isFile
                  ? FILE_ICONS[node.fileType || 'doc']
                  : node.expanded
                    ? <FolderOpen className="w-4 h-4 text-accent" />
                    : <Folder className="w-4 h-4 text-accent/70" />
                }
              </div>

              {/* Name */}
              <span className="flex-1 text-sm font-medium text-foreground group-hover:text-accent smooth-transition truncate">
                {node.name}
              </span>

              {/* Size bar */}
              <div className="hidden sm:flex items-center gap-2">
                <div className="w-16 h-1.5 rounded-full bg-border/50 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min(sizePercent, 100)}%` }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className={`h-full rounded-full ${isFile ? 'bg-secondary' : 'bg-accent'}`}
                  />
                </div>
                <span className="text-xs text-muted-foreground font-mono w-14 text-right">
                  {size.toFixed(1)} MB
                </span>
              </div>

              {/* Delete button */}
              {node.id !== 'root' && (
                <motion.button
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  className="opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-red-500/20 text-muted-foreground hover:text-red-500 smooth-transition flex-shrink-0"
                  onClick={(e) => { e.stopPropagation(); deleteNode(node.id); }}
                >
                  <Trash2 className="w-3 h-3" />
                </motion.button>
              )}
            </motion.div>

            <AnimatePresence>
              {node.expanded && node.children && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  {node.children.map((child) => (
                    <FileItem key={child.id} node={child} level={(level || 0) + 1} />
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-4"
    >
      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'Total Size', value: `${totalSize.toFixed(1)} MB`, color: 'text-accent', bg: 'bg-accent/10 border-accent/30' },
          { label: 'Files', value: totalFiles, color: 'text-secondary', bg: 'bg-secondary/10 border-secondary/30' },
          { label: 'Folders', value: 3, color: 'text-emerald-500', bg: 'bg-emerald-500/10 border-emerald-500/30' },
        ].map((s) => (
          <motion.div
            key={s.label}
            whileHover={{ scale: 1.02 }}
            className={`p-3 rounded-xl border ${s.bg} text-center`}
          >
            <p className="text-xs text-muted-foreground mb-1">{s.label}</p>
            <motion.p
              key={String(s.value)}
              initial={{ scale: 1.1 }}
              animate={{ scale: 1 }}
              className={`text-xl font-bold ${s.color}`}
            >
              {s.value}
            </motion.p>
          </motion.div>
        ))}
      </div>

      {/* File tree */}
      <div className="rounded-xl border border-border/50 bg-card/30 overflow-hidden">
        <div className="px-4 py-2.5 border-b border-border/50 bg-card/50 flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500/60" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
            <div className="w-3 h-3 rounded-full bg-emerald-500/60" />
          </div>
          <span className="text-xs text-muted-foreground font-mono ml-2">File Explorer</span>
        </div>
        <div className="p-2 max-h-72 overflow-y-auto">
          <FileItem node={fileSystem} />
        </div>
      </div>

      {/* Composite insight */}
      <div className="p-4 rounded-xl bg-card/50 border border-border/50 text-xs text-muted-foreground">
        <p className="font-semibold text-foreground text-sm mb-2">Composite in action:</p>
        <p>Deleting a <span className="text-accent font-semibold">Folder</span> recursively deletes all children. Calculating size works identically on both files and folders — same interface, different behavior.</p>
      </div>
    </motion.div>
  );
}
