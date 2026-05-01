import { useState } from "react";
import { useListApplications, useUpdateApplication, useDeleteApplication, getListApplicationsQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { getSessionId } from "@/lib/session";
import { Link } from "wouter";
import { Building, MapPin, Search, GraduationCap, Briefcase, Trash2, Edit2, CheckCircle2, Clock, XCircle, ChevronDown, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useToast } from "@/hooks/use-toast";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";

export default function Applications() {
  const sessionId = getSessionId();
  const [activeTab, setActiveTab] = useState("all");
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data, isLoading } = useListApplications(
    { sessionId, status: activeTab !== "all" ? activeTab : undefined },
    { query: { queryKey: getListApplicationsQueryKey({ sessionId, status: activeTab !== "all" ? activeTab : undefined }) } }
  );

  const updateApp = useUpdateApplication();
  const deleteApp = useDeleteApplication();

  const [editingNotes, setEditingNotes] = useState<{ id: number; notes: string } | null>(null);

  const handleStatusChange = (id: number, newStatus: string) => {
    updateApp.mutate(
      { id, data: { status: newStatus } },
      {
        onSuccess: () => {
          toast({ title: "Status updated" });
          queryClient.invalidateQueries({ queryKey: getListApplicationsQueryKey({ sessionId }) });
          queryClient.invalidateQueries({ queryKey: getListApplicationsQueryKey({ sessionId, status: activeTab }) });
        },
        onError: () => toast({ title: "Failed to update status", variant: "destructive" })
      }
    );
  };

  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to remove this application from your tracker?")) {
      deleteApp.mutate(
        { id },
        {
          onSuccess: () => {
            toast({ title: "Application removed" });
            queryClient.invalidateQueries({ queryKey: getListApplicationsQueryKey({ sessionId }) });
          }
        }
      );
    }
  };

  const handleSaveNotes = () => {
    if (!editingNotes) return;
    updateApp.mutate(
      { id: editingNotes.id, data: { notes: editingNotes.notes } },
      {
        onSuccess: () => {
          toast({ title: "Notes saved" });
          setEditingNotes(null);
          queryClient.invalidateQueries({ queryKey: getListApplicationsQueryKey({ sessionId }) });
        }
      }
    );
  };

  const statusColors: Record<string, string> = {
    "Applied": "bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900/30 dark:text-blue-400",
    "In Review": "bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-900/30 dark:text-amber-400",
    "Accepted": "bg-green-100 text-green-800 border-green-200 dark:bg-green-900/30 dark:text-green-400",
    "Rejected": "bg-red-100 text-red-800 border-red-200 dark:bg-red-900/30 dark:text-red-400",
  };

  const StatusIcon = ({ status }: { status: string }) => {
    if (status === "Applied") return <Clock className="h-3 w-3 mr-1" />;
    if (status === "In Review") return <Search className="h-3 w-3 mr-1" />;
    if (status === "Accepted") return <CheckCircle2 className="h-3 w-3 mr-1" />;
    return <XCircle className="h-3 w-3 mr-1" />;
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold font-serif">Application Tracker</h1>
          <p className="text-muted-foreground mt-1">Manage all your global jobs and scholarships in one place.</p>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="bg-muted/50 p-1">
          <TabsTrigger value="all" className="min-w-24">All</TabsTrigger>
          <TabsTrigger value="Applied" className="min-w-24">Applied {data?.byStatus?.['Applied'] ? `(${data.byStatus['Applied']})` : ''}</TabsTrigger>
          <TabsTrigger value="In Review" className="min-w-24">In Review {data?.byStatus?.['In Review'] ? `(${data.byStatus['In Review']})` : ''}</TabsTrigger>
          <TabsTrigger value="Accepted" className="min-w-24">Accepted {data?.byStatus?.['Accepted'] ? `(${data.byStatus['Accepted']})` : ''}</TabsTrigger>
          <TabsTrigger value="Rejected" className="min-w-24">Rejected {data?.byStatus?.['Rejected'] ? `(${data.byStatus['Rejected']})` : ''}</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="m-0">
          {isLoading ? (
            <div className="space-y-4">
              {Array(3).fill(0).map((_, i) => <Skeleton key={i} className="h-40 w-full rounded-xl" />)}
            </div>
          ) : data?.applications.length === 0 ? (
            <div className="text-center py-20 bg-muted/20 border rounded-xl border-dashed">
              <div className="mx-auto w-16 h-16 bg-card rounded-full flex items-center justify-center mb-4 border shadow-sm">
                <Briefcase className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-medium mb-2">No applications found</h3>
              <p className="text-muted-foreground max-w-md mx-auto mb-6">
                Start tracking your applications by clicking "Track Application" on any job or scholarship.
              </p>
              <div className="flex justify-center gap-4">
                <Button asChild variant="outline">
                  <Link href="/jobs">Browse Jobs</Link>
                </Button>
                <Button asChild variant="outline">
                  <Link href="/scholarships">Browse Scholarships</Link>
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {data?.applications.map((app) => (
                <Card key={app.id} className="overflow-hidden hover:border-primary/30 transition-colors shadow-sm">
                  <div className="flex flex-col sm:flex-row">
                    <div className="p-6 flex-1 flex flex-col">
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex items-center gap-2 mb-1">
                          <Badge variant="outline" className="text-xs uppercase tracking-wider font-semibold">
                            {app.opportunityType === "job" ? <Briefcase className="h-3 w-3 mr-1" /> : <GraduationCap className="h-3 w-3 mr-1" />}
                            {app.opportunityType}
                          </Badge>
                          <span className="text-xs text-muted-foreground">
                            Added {new Date(app.appliedAt).toLocaleDateString()}
                          </span>
                        </div>
                        
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="outline" size="sm" className={`h-8 border ${statusColors[app.status]}`}>
                              <StatusIcon status={app.status} /> {app.status} <ChevronDown className="h-3 w-3 ml-2" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            {["Applied", "In Review", "Accepted", "Rejected"].map(status => (
                              <DropdownMenuItem 
                                key={status} 
                                onClick={() => handleStatusChange(app.id, status)}
                                className={app.status === status ? "bg-muted font-medium" : ""}
                              >
                                {app.status === status && <Check className="h-4 w-4 mr-2" />}
                                <span className={app.status === status ? "" : "ml-6"}>{status}</span>
                              </DropdownMenuItem>
                            ))}
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>

                      <h3 className="text-xl font-bold font-serif mb-1">
                        <Link 
                          href={app.opportunityType === "job" ? `/jobs/${app.opportunityId}` : `/scholarships/${app.opportunityId}`}
                          className="hover:text-primary transition-colors"
                        >
                          {app.opportunityTitle}
                        </Link>
                      </h3>
                      
                      <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted-foreground mb-4">
                        <span className="flex items-center gap-1 font-medium text-foreground/80">
                          <Building className="h-4 w-4" /> {app.opportunityCompany}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" /> {app.opportunityCountry}
                        </span>
                      </div>

                      <div className="mt-auto pt-4 border-t flex justify-between items-center bg-muted/10 -mx-6 -mb-6 px-6 py-3">
                        <div className="flex-1">
                          {app.notes ? (
                            <p className="text-sm italic text-muted-foreground line-clamp-1 border-l-2 border-primary/40 pl-2">
                              "{app.notes}"
                            </p>
                          ) : (
                            <span className="text-sm text-muted-foreground italic opacity-50">No notes added</span>
                          )}
                        </div>
                        <div className="flex gap-2 shrink-0 ml-4">
                          <Button variant="ghost" size="sm" className="h-8" onClick={() => setEditingNotes({ id: app.id, notes: app.notes || "" })}>
                            <Edit2 className="h-4 w-4 mr-1" /> Notes
                          </Button>
                          <Button variant="ghost" size="sm" className="h-8 text-destructive hover:text-destructive hover:bg-destructive/10" onClick={() => handleDelete(app.id)}>
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>

      {/* Edit Notes Dialog */}
      <Dialog open={!!editingNotes} onOpenChange={(open) => !open && setEditingNotes(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Application Notes</DialogTitle>
          </DialogHeader>
          <div className="py-4">
            <Textarea 
              placeholder="E.g. Interview scheduled for Friday, recruiter name is Sarah..."
              className="min-h-[150px]"
              value={editingNotes?.notes || ""}
              onChange={(e) => setEditingNotes(prev => prev ? { ...prev, notes: e.target.value } : null)}
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditingNotes(null)}>Cancel</Button>
            <Button onClick={handleSaveNotes}>Save Notes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}