import { useState } from "react";
import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import type { Id } from "../../convex/_generated/dataModel";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Users,
  TrendingUp,
  Star,
  Clock,
  Filter,
  ChevronDown,
  ChevronUp,
  Phone,
  Mail,
  Globe,
  Building2,
  MessageSquare,
  DollarSign,
} from "lucide-react";

const STATUS_OPTIONS = [
  { value: "new", label: "New", color: "bg-blue-500" },
  { value: "contacted", label: "Contacted", color: "bg-yellow-500" },
  { value: "qualified", label: "Qualified", color: "bg-purple-500" },
  { value: "proposal_sent", label: "Proposal Sent", color: "bg-orange-500" },
  { value: "closed_won", label: "Closed Won", color: "bg-green-500" },
  { value: "closed_lost", label: "Closed Lost", color: "bg-red-500" },
] as const;

type LeadStatus = (typeof STATUS_OPTIONS)[number]["value"];

export function DashboardPage() {
  const leads = useQuery(api.leads.list) || [];
  const updateStatus = useMutation(api.leads.updateStatus);
  const addNote = useMutation(api.leads.addNote);
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [noteText, setNoteText] = useState("");

  const filteredLeads =
    filterStatus === "all"
      ? leads
      : leads.filter((l) => l.status === filterStatus);

  // Stats
  const totalLeads = leads.length;
  const newLeads = leads.filter((l) => l.status === "new").length;
  const qualifiedLeads = leads.filter(
    (l) => l.status === "qualified" || l.status === "proposal_sent"
  ).length;
  const closedWon = leads.filter((l) => l.status === "closed_won").length;
  // Average score for future use
  // const avgScore = leads.length > 0 ? Math.round(leads.reduce((acc, l) => acc + (l.qualityScore || 0), 0) / leads.length) : 0;

  const handleStatusChange = async (
    leadId: Id<"leads">,
    status: LeadStatus
  ) => {
    await updateStatus({ leadId, status });
  };

  const handleSaveNote = async (leadId: Id<"leads">) => {
    if (!noteText.trim()) return;
    await addNote({ leadId, notes: noteText });
    setNoteText("");
  };

  const getStatusBadge = (status: string) => {
    const opt = STATUS_OPTIONS.find((s) => s.value === status);
    if (!opt) return null;
    return (
      <Badge
        variant="outline"
        className={`${opt.color}/20 text-white border-0 text-[10px] uppercase tracking-wider`}
      >
        <span
          className={`inline-block h-1.5 w-1.5 rounded-full ${opt.color} mr-1.5`}
        />
        {opt.label}
      </Badge>
    );
  };

  const getScoreColor = (score: number) => {
    if (score >= 70) return "text-green-400";
    if (score >= 40) return "text-yellow-400";
    return "text-red-400";
  };

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-black">Lead Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Manage and track roofing leads from the Revenue Engine.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          {
            icon: <Users className="h-5 w-5" />,
            label: "Total Leads",
            value: totalLeads,
            color: "text-blue-400",
          },
          {
            icon: <Clock className="h-5 w-5" />,
            label: "New (Uncontacted)",
            value: newLeads,
            color: "text-yellow-400",
          },
          {
            icon: <Star className="h-5 w-5" />,
            label: "Qualified / Proposal",
            value: qualifiedLeads,
            color: "text-purple-400",
          },
          {
            icon: <TrendingUp className="h-5 w-5" />,
            label: "Closed Won",
            value: closedWon,
            color: "text-green-400",
          },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border bg-card p-4 flex items-center gap-4"
          >
            <div
              className={`h-10 w-10 rounded-lg bg-muted flex items-center justify-center ${stat.color}`}
            >
              {stat.icon}
            </div>
            <div>
              <p className="text-2xl font-black">{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Filter bar */}
      <div className="flex items-center gap-3">
        <Filter className="h-4 w-4 text-muted-foreground" />
        <Select value={filterStatus} onValueChange={setFilterStatus}>
          <SelectTrigger className="w-[180px] h-9 text-sm">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Leads</SelectItem>
            {STATUS_OPTIONS.map((s) => (
              <SelectItem key={s.value} value={s.value}>
                {s.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <span className="text-xs text-muted-foreground">
          {filteredLeads.length} lead{filteredLeads.length !== 1 ? "s" : ""}
        </span>
      </div>

      {/* Lead list */}
      {filteredLeads.length === 0 ? (
        <div className="rounded-xl border bg-card p-12 text-center">
          <Users className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
          <p className="font-bold">No leads yet</p>
          <p className="text-sm text-muted-foreground mt-1">
            Leads from the audit form and landing page will appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredLeads.map((lead) => {
            const isExpanded = expandedId === lead._id;
            return (
              <div
                key={lead._id}
                className="rounded-xl border bg-card overflow-hidden"
              >
                {/* Lead row */}
                <button
                  className="w-full flex items-center justify-between p-4 text-left hover:bg-muted/50 transition"
                  onClick={() => {
                    setExpandedId(isExpanded ? null : lead._id);
                    setNoteText(lead.notes || "");
                  }}
                >
                  <div className="flex items-center gap-4 min-w-0">
                    {/* Score */}
                    <div
                      className={`h-10 w-10 rounded-lg bg-muted flex items-center justify-center font-black text-sm shrink-0 ${getScoreColor(lead.qualityScore || 0)}`}
                    >
                      {lead.qualityScore || "—"}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-bold text-sm truncate">
                          {lead.name}
                        </span>
                        {getStatusBadge(lead.status)}
                        <Badge
                          variant="outline"
                          className="text-[10px] uppercase tracking-wider border-muted-foreground/30"
                        >
                          {lead.source}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground mt-0.5 truncate">
                        {lead.companyName} · {lead.email}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="text-xs text-muted-foreground hidden sm:block">
                      {new Date(lead._creationTime).toLocaleDateString()}
                    </span>
                    {isExpanded ? (
                      <ChevronUp className="h-4 w-4 text-muted-foreground" />
                    ) : (
                      <ChevronDown className="h-4 w-4 text-muted-foreground" />
                    )}
                  </div>
                </button>

                {/* Expanded details */}
                {isExpanded && (
                  <div className="border-t p-5 space-y-5 bg-muted/30">
                    {/* Contact info */}
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      <InfoItem
                        icon={<Mail className="h-4 w-4" />}
                        label="Email"
                        value={lead.email}
                      />
                      <InfoItem
                        icon={<Phone className="h-4 w-4" />}
                        label="Phone"
                        value={lead.phone}
                      />
                      <InfoItem
                        icon={<Building2 className="h-4 w-4" />}
                        label="Company"
                        value={lead.companyName}
                      />
                      <InfoItem
                        icon={<Globe className="h-4 w-4" />}
                        label="Website"
                        value={lead.websiteUrl || "—"}
                      />
                    </div>

                    {/* Qualification */}
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      <InfoItem
                        icon={<DollarSign className="h-4 w-4" />}
                        label="Annual Revenue"
                        value={lead.annualRevenue || "—"}
                      />
                      <InfoItem
                        icon={<DollarSign className="h-4 w-4" />}
                        label="Marketing Spend"
                        value={lead.monthlyMarketingSpend || "—"}
                      />
                      <InfoItem
                        icon={<MessageSquare className="h-4 w-4" />}
                        label="Challenge"
                        value={lead.biggestChallenge || "—"}
                      />
                    </div>

                    {lead.primaryServices &&
                      lead.primaryServices.length > 0 && (
                        <div>
                          <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">
                            Services
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {lead.primaryServices.map((s) => (
                              <Badge
                                key={s}
                                variant="secondary"
                                className="text-xs"
                              >
                                {s}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}

                    {/* Status & Notes */}
                    <div className="flex flex-col sm:flex-row gap-4">
                      <div className="sm:w-48">
                        <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">
                          Status
                        </p>
                        <Select
                          value={lead.status}
                          onValueChange={(v) =>
                            handleStatusChange(
                              lead._id,
                              v as LeadStatus
                            )
                          }
                        >
                          <SelectTrigger className="h-9 text-sm">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {STATUS_OPTIONS.map((s) => (
                              <SelectItem key={s.value} value={s.value}>
                                {s.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="flex-1">
                        <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">
                          Notes
                        </p>
                        <div className="flex gap-2">
                          <textarea
                            value={noteText}
                            onChange={(e) => setNoteText(e.target.value)}
                            placeholder="Add notes about this lead..."
                            rows={2}
                            className="flex-1 rounded-lg bg-background border p-2.5 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-ring"
                          />
                          <Button
                            variant="outline"
                            size="sm"
                            className="self-end"
                            onClick={() => handleSaveNote(lead._id)}
                          >
                            Save
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function InfoItem({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div>
      <p className="text-xs text-muted-foreground flex items-center gap-1.5 mb-1">
        {icon} {label}
      </p>
      <p className="text-sm font-medium truncate">{value}</p>
    </div>
  );
}
