import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { Info, Plus, Trash2, UserCheck, Users } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useAddAdmin, useAdmins, useRemoveAdmin } from "../../hooks/useBackend";

export default function AdminAdminsPage() {
  const { data: admins, isLoading } = useAdmins();
  const addAdmin = useAddAdmin();
  const removeAdmin = useRemoveAdmin();
  const { identity } = useInternetIdentity();

  const [newPrincipal, setNewPrincipal] = useState("");
  const [removeTarget, setRemoveTarget] = useState<string | null>(null);

  const myPrincipal = identity?.getPrincipal().toText() ?? "";

  async function handleAdd() {
    const trimmed = newPrincipal.trim();
    if (!trimmed) {
      toast.error("Please enter a principal ID");
      return;
    }
    try {
      const success = await addAdmin.mutateAsync(trimmed);
      if (success) {
        toast.success("Admin added successfully");
        setNewPrincipal("");
      } else {
        toast.error(
          "Could not add admin. Check the principal ID and try again.",
        );
      }
    } catch {
      toast.error("Failed to add admin");
    }
  }

  async function handleRemove() {
    if (!removeTarget) return;
    try {
      const success = await removeAdmin.mutateAsync(removeTarget);
      if (success) {
        toast.success("Admin removed");
      } else {
        toast.error("Could not remove admin");
      }
    } catch {
      toast.error("Failed to remove admin");
    }
    setRemoveTarget(null);
  }

  return (
    <div className="max-w-2xl" data-ocid="admin.admins.page">
      <div className="flex items-center gap-2 mb-6">
        <Users size={20} className="text-primary" />
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground">
            Admin Users
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Manage who can access and manage your store's admin panel
          </p>
        </div>
      </div>

      {/* Info box */}
      <div className="bg-primary/5 border border-primary/20 rounded-xl p-4 mb-6 flex gap-3">
        <Info size={18} className="text-primary shrink-0 mt-0.5" />
        <div className="text-sm text-foreground/80 space-y-1">
          <p className="font-semibold text-foreground">
            How admin access works
          </p>
          <p>
            Each admin logs in using their <strong>Internet Identity</strong> —
            a secure, password-free login that uses their device (fingerprint,
            Face ID, or security key).
          </p>
          <p>
            To add a new admin, ask them to log in at{" "}
            <a
              href="https://identity.ic0.app"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline underline-offset-2"
            >
              identity.ic0.app
            </a>{" "}
            and share their <strong>Principal ID</strong> with you. Paste it
            below.
          </p>
        </div>
      </div>

      {/* Add admin */}
      <section
        className="bg-card border border-border/60 rounded-xl p-5 mb-6"
        data-ocid="admin.admins.add.section"
      >
        <h2 className="font-display font-semibold text-foreground mb-1">
          Add New Admin
        </h2>
        <p className="text-xs text-muted-foreground mb-4">
          Paste the exact Internet Identity Principal ID of the person you want
          to grant admin access to.
        </p>
        <div className="space-y-1.5">
          <Label htmlFor="principal">Principal ID</Label>
          <Input
            id="principal"
            value={newPrincipal}
            onChange={(e) => setNewPrincipal(e.target.value)}
            placeholder="e.g. aaaaa-bbbbb-ccccc-ddddd-eeeee-fffff-ggggg-hhhhh-cai"
            className="font-mono text-xs"
            data-ocid="admin.admins.principal.input"
          />
        </div>
        <Button
          type="button"
          onClick={handleAdd}
          disabled={addAdmin.isPending || !newPrincipal.trim()}
          className="mt-3 bg-primary hover:bg-primary/90 text-primary-foreground"
          data-ocid="admin.admins.add.button"
        >
          <Plus size={15} className="mr-2" />
          {addAdmin.isPending ? "Adding…" : "Add Admin"}
        </Button>
      </section>

      {/* Current admins list */}
      <section data-ocid="admin.admins.list.section">
        <h2 className="font-display font-semibold text-foreground mb-3">
          Current Admins
        </h2>

        {isLoading ? (
          <div className="space-y-2">
            {(["a1", "a2"] as const).map((k) => (
              <Skeleton key={k} className="h-16 w-full rounded-xl" />
            ))}
          </div>
        ) : !admins || admins.length === 0 ? (
          <div
            className="bg-card border border-dashed border-border/80 rounded-xl py-10 text-center"
            data-ocid="admin.admins.empty_state"
          >
            <Users size={24} className="mx-auto text-muted-foreground mb-2" />
            <p className="text-sm text-muted-foreground">No admins found.</p>
          </div>
        ) : (
          <div className="space-y-2">
            {admins.map((principal, i) => {
              const isMe = principal === myPrincipal;
              return (
                <div
                  key={principal}
                  className="bg-card border border-border/60 rounded-xl px-4 py-3 flex items-center gap-3"
                  data-ocid={`admin.admins.item.${i + 1}`}
                >
                  <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <UserCheck size={17} className="text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-mono text-xs text-foreground truncate">
                      {principal}
                    </p>
                    {isMe && (
                      <p className="text-xs text-primary font-medium mt-0.5">
                        This is you (currently logged in)
                      </p>
                    )}
                  </div>
                  {!isMe && (
                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={() => setRemoveTarget(principal)}
                      className="h-8 w-8 shrink-0 text-muted-foreground hover:text-destructive"
                      data-ocid={`admin.admins.delete_button.${i + 1}`}
                      aria-label="Remove admin"
                    >
                      <Trash2 size={15} />
                    </Button>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Remove confirm */}
      <AlertDialog
        open={removeTarget !== null}
        onOpenChange={(v) => !v && setRemoveTarget(null)}
      >
        <AlertDialogContent data-ocid="admin.admins.remove.dialog">
          <AlertDialogHeader>
            <AlertDialogTitle>Remove admin access?</AlertDialogTitle>
            <AlertDialogDescription>
              This person will no longer be able to log in and manage the store.
              You can add them back at any time.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-ocid="admin.admins.remove.cancel_button">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleRemove}
              className="bg-destructive hover:bg-destructive/90 text-destructive-foreground"
              data-ocid="admin.admins.remove.confirm_button"
            >
              Remove Admin
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
