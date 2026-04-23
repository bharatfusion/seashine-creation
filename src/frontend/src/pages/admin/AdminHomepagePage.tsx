import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import { Plus, X } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import {
  useFeaturedProducts,
  useHomepageContent,
  useProducts,
  useUpdateHomepageContent,
} from "../../hooks/useBackend";
import type { WhyChooseUsItem } from "../../types";
import { SAMPLE_PRODUCTS } from "../../types";

export default function AdminHomepagePage() {
  const { data: content, isLoading } = useHomepageContent();
  const { data: allProducts } = useProducts();
  const updateContent = useUpdateHomepageContent();

  const [heroTitle, setHeroTitle] = useState("Seashine Creation");
  const [heroSubtitle, setHeroSubtitle] = useState("Turning memories into art");
  const [whyItems, setWhyItems] = useState<WhyChooseUsItem[]>([]);
  const [featuredIds, setFeaturedIds] = useState<bigint[]>([]);

  useEffect(() => {
    if (content) {
      setHeroTitle(content.heroTitle);
      setHeroSubtitle(content.heroSubtitle);
      setWhyItems(content.whyChooseUs);
      setFeaturedIds(content.featuredProductIds);
    }
  }, [content]);

  const displayProducts =
    allProducts && allProducts.length > 0 ? allProducts : SAMPLE_PRODUCTS;

  async function handleSave() {
    try {
      await updateContent.mutateAsync({
        heroTitle,
        heroSubtitle,
        whyChooseUs: whyItems,
        featuredProductIds: featuredIds,
        bannerIds: content?.bannerIds ?? [],
      });
      toast.success("Homepage updated");
    } catch {
      toast.error("Failed to update homepage");
    }
  }

  function toggleFeatured(id: bigint) {
    setFeaturedIds((ids) =>
      ids.includes(id) ? ids.filter((i) => i !== id) : [...ids, id],
    );
  }

  function updateWhyItem(
    index: number,
    field: keyof WhyChooseUsItem,
    value: string,
  ) {
    setWhyItems((items) =>
      items.map((item, i) =>
        i === index ? { ...item, [field]: value } : item,
      ),
    );
  }

  function addWhyItem() {
    setWhyItems((items) => [...items, { title: "", description: "" }]);
  }

  function removeWhyItem(index: number) {
    setWhyItems((items) => items.filter((_, i) => i !== index));
  }

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-8 w-1/3" />
        <Skeleton className="h-40 w-full" />
      </div>
    );
  }

  return (
    <div className="max-w-2xl" data-ocid="admin.homepage.page">
      <div className="mb-6">
        <h1 className="font-display text-2xl font-bold text-foreground">
          Homepage Content
        </h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          Manage hero text, featured products, and Why Choose Us section
        </p>
      </div>

      <div className="space-y-8">
        {/* Hero */}
        <section className="bg-card border border-border/60 rounded-xl p-5 space-y-4">
          <h2 className="font-display font-semibold text-foreground">
            Hero Section
          </h2>
          <div className="space-y-1.5">
            <Label>Hero Title</Label>
            <Input
              value={heroTitle}
              onChange={(e) => setHeroTitle(e.target.value)}
              data-ocid="admin.homepage.hero_title.input"
            />
          </div>
          <div className="space-y-1.5">
            <Label>Hero Subtitle</Label>
            <Input
              value={heroSubtitle}
              onChange={(e) => setHeroSubtitle(e.target.value)}
              data-ocid="admin.homepage.hero_subtitle.input"
            />
          </div>
        </section>

        {/* Featured products */}
        <section className="bg-card border border-border/60 rounded-xl p-5 space-y-4">
          <h2 className="font-display font-semibold text-foreground">
            Featured Products
          </h2>
          <p className="text-sm text-muted-foreground">
            Toggle products to feature on the homepage
          </p>
          <div className="space-y-2">
            {displayProducts.slice(0, 12).map((p, i) => (
              <div
                key={p.id.toString()}
                className="flex items-center justify-between py-2 border-b border-border/60 last:border-0"
                data-ocid={`admin.homepage.featured.item.${i + 1}`}
              >
                <span className="text-sm font-medium text-foreground">
                  {p.name}
                </span>
                <Switch
                  checked={featuredIds.includes(p.id)}
                  onCheckedChange={() => toggleFeatured(p.id)}
                  data-ocid={`admin.homepage.featured.switch.${i + 1}`}
                />
              </div>
            ))}
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="bg-card border border-border/60 rounded-xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-semibold text-foreground">
              Why Choose Us
            </h2>
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={addWhyItem}
              className="border-primary/40 text-primary hover:bg-primary/5"
              data-ocid="admin.homepage.why_add.button"
            >
              <Plus size={14} className="mr-1" />
              Add
            </Button>
          </div>
          <div className="space-y-4">
            {whyItems.map((item, i) => (
              <div
                key={item.title || `why-item-${i}`}
                className="border border-border/60 rounded-lg p-4 space-y-3 relative"
                data-ocid={`admin.homepage.why.item.${i + 1}`}
              >
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <button
                      type="button"
                      className="absolute top-3 right-3 text-muted-foreground hover:text-destructive transition-smooth"
                      aria-label="Remove item"
                      data-ocid={`admin.homepage.why.delete_button.${i + 1}`}
                    >
                      <X size={15} />
                    </button>
                  </AlertDialogTrigger>
                  <AlertDialogContent data-ocid="admin.homepage.why.remove.dialog">
                    <AlertDialogHeader>
                      <AlertDialogTitle>Remove Section?</AlertDialogTitle>
                      <AlertDialogDescription>
                        This will remove this section from the homepage.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel data-ocid="admin.homepage.why.remove.cancel_button">
                        Cancel
                      </AlertDialogCancel>
                      <AlertDialogAction
                        onClick={() => removeWhyItem(i)}
                        data-ocid="admin.homepage.why.remove.confirm_button"
                      >
                        Remove
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
                <div className="space-y-1.5">
                  <Label>Title</Label>
                  <Input
                    value={item.title}
                    onChange={(e) => updateWhyItem(i, "title", e.target.value)}
                    placeholder="e.g. Handcrafted"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>Description</Label>
                  <Input
                    value={item.description}
                    onChange={(e) =>
                      updateWhyItem(i, "description", e.target.value)
                    }
                    placeholder="Short description"
                  />
                </div>
              </div>
            ))}
            {whyItems.length === 0 && (
              <p className="text-sm text-muted-foreground text-center py-4">
                No items. Add one above.
              </p>
            )}
          </div>
        </section>

        <Button
          type="button"
          size="lg"
          onClick={handleSave}
          disabled={updateContent.isPending}
          className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold w-full sm:w-auto"
          data-ocid="admin.homepage.save.button"
        >
          {updateContent.isPending ? "Saving…" : "Save Homepage"}
        </Button>
      </div>
    </div>
  );
}
