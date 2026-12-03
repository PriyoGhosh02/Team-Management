'use client';

import React, { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  Download,
  FileText,
  Paperclip,
  Search,
  Trash2,
  Upload,
} from 'lucide-react';
import { toast } from 'sonner';
import { AttachmentDto, ProjectDto, hasOrgPermission } from '@strata/shared';
import { api } from '@/lib/api';
import { formatBytes, formatRelativeTime } from '@/lib/utils';
import { useAuthStore } from '@/stores/auth.store';
import { PageHeader } from '@/components/layout/page-header';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { EmptyState, Skeleton } from '@/components/ui/empty-state';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

export default function FilesPage() {
  const queryClient = useQueryClient();
  const user = useAuthStore((s) => s.user);
  const activeOrgId = useAuthStore((s) => s.activeOrgId);
  const organizations = useAuthStore((s) => s.organizations);
  const myRole = organizations.find((o) => o.id === activeOrgId)?.myRole;

  const [projectFilter, setProjectFilter] = useState('all');
  const [mimeGroup, setMimeGroup] = useState('all');
  const [search, setSearch] = useState('');
  const [uploadProjectId, setUploadProjectId] = useState('');

  const { data: projects = [] } = useQuery({
    queryKey: ['projects', activeOrgId],
    queryFn: async () => (await api.get<ProjectDto[]>('/api/projects')).data,
    enabled: Boolean(activeOrgId),
  });

  const { data: files = [], isLoading } = useQuery({
    queryKey: ['files', activeOrgId, projectFilter, mimeGroup, search],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (projectFilter !== 'all') params.set('projectId', projectFilter);
      if (mimeGroup !== 'all') params.set('mimeGroup', mimeGroup);
      if (search.trim()) params.set('search', search.trim());
      return (await api.get<AttachmentDto[]>(`/api/files?${params.toString()}`)).data;
    },
    enabled: Boolean(activeOrgId),
  });

  const uploadMutation = useMutation({
    mutationFn: (file: File) => {
      const targetProj = uploadProjectId || projects[0]?.id;
      if (!targetProj) throw new Error('Select a project first');
      const fd = new FormData();
      fd.append('projectId', targetProj);
      fd.append('file', file);
      return api.upload<AttachmentDto>('/api/files/upload', fd);
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['files'] });
      toast.success('File uploaded');
    },
    onError: (err: Error) => toast.error(err.message),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => api.delete(`/api/files/${id}`),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['files'] });
      toast.success('File deleted');
    },
    onError: (err: Error) => toast.error(err.message),
  });

  const projectMap = new Map(projects.map((p) => [p.id, p]));

  return (
    <div className="space-y-6">
      <PageHeader
        title="Files & Attachments"
        description="Browse, preview, upload, and download project assets across your workspace."
        breadcrumbs={[{ label: 'WorkSphere' }, { label: 'Files' }]}
        actions={
          hasOrgPermission(myRole, 'file:upload') && projects.length > 0 ? (
            <div className="flex items-center gap-2">
              <Select
                value={uploadProjectId || projects[0]?.id || ''}
                onValueChange={setUploadProjectId}
              >
                <SelectTrigger className="h-9 w-44 text-xs">
                  <SelectValue placeholder="Target project" />
                </SelectTrigger>
                <SelectContent>
                  {projects.map((p) => (
                    <SelectItem key={p.id} value={p.id}>
                      {p.key} — {p.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <label className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg bg-primary px-3.5 text-xs font-medium text-primary-foreground shadow-subtle hover:bg-primary/90">
                <Upload className="h-3.5 w-3.5" />
                {uploadMutation.isPending ? 'Uploading...' : 'Upload File'}
                <input
                  type="file"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) uploadMutation.mutate(f);
                    e.target.value = '';
                  }}
                />
              </label>
            </div>
          ) : null
        }
      />

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[200px] max-w-xs">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search filename..."
            className="pl-9"
          />
        </div>
        <Select value={projectFilter} onValueChange={setProjectFilter}>
          <SelectTrigger className="w-44">
            <SelectValue placeholder="All Projects" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Projects</SelectItem>
            {projects.map((p) => (
              <SelectItem key={p.id} value={p.id}>
                {p.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={mimeGroup} onValueChange={setMimeGroup}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="All Types" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="image">Images</SelectItem>
            <SelectItem value="document">Documents (PDF/Office)</SelectItem>
            <SelectItem value="archive">ZIP Archives</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {isLoading ? (
        <Skeleton className="h-64 w-full rounded-xl" />
      ) : files.length === 0 ? (
        <EmptyState
          icon={Paperclip}
          title="No files uploaded yet"
          description="Attach designs, specs, spreadsheets, or deliverables to any project or task."
        />
      ) : (
        <Card>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>File</TableHead>
                <TableHead>Project</TableHead>
                <TableHead>Uploaded By</TableHead>
                <TableHead>Size</TableHead>
                <TableHead>Uploaded</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {files.map((f) => {
                const proj = projectMap.get(f.projectId);
                return (
                  <TableRow key={f.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        {f.mimeType.startsWith('image/') ? (
                          <img
                            src={f.downloadUrl}
                            alt={f.originalName}
                            className="h-9 w-9 rounded object-cover border border-border"
                          />
                        ) : (
                          <div className="flex h-9 w-9 items-center justify-center rounded bg-muted">
                            <FileText className="h-4 w-4 text-muted-foreground" />
                          </div>
                        )}
                        <div>
                          <p className="font-medium">{f.originalName}</p>
                          <p className="text-[11px] text-muted-foreground">{f.mimeType}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>{proj ? `${proj.key} · ${proj.name}` : '—'}</TableCell>
                    <TableCell>{f.uploadedBy.name}</TableCell>
                    <TableCell>{formatBytes(f.sizeBytes)}</TableCell>
                    <TableCell className="text-muted-foreground">
                      {formatRelativeTime(f.createdAt)}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="inline-flex gap-1">
                        <Button variant="ghost" size="icon-sm" asChild>
                          <a href={f.downloadUrl} target="_blank" rel="noreferrer">
                            <Download className="h-3.5 w-3.5" />
                          </a>
                        </Button>
                        {(f.uploadedBy.id === user?.id ||
                          hasOrgPermission(myRole, 'file:delete_any')) ? (
                          <Button
                            variant="ghost"
                            size="icon-sm"
                            className="text-destructive"
                            onClick={() => deleteMutation.mutate(f.id)}
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </Button>
                        ) : null}
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </Card>
      )}
    </div>
  );
}
