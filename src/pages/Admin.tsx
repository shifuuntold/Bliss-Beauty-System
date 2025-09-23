import { Helmet } from "react-helmet-async";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { useAdmin } from "@/hooks/useAdmin";
import { useProducts } from "@/hooks/useProducts";
import Header from "@/components/site/Header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Trash2, Edit, Plus, Undo } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

const Admin = () => {
  const { user } = useAuth();
  const { isAdmin, isLoading: adminLoading } = useAdmin();
  const { 
    products, 
    deletedProducts, 
    loading, 
    addProduct, 
    updateProduct, 
    deleteProduct, 
    restoreProduct, 
    permanentlyDeleteProduct,
    fetchDeletedProducts 
  } = useProducts();
  const navigate = useNavigate();
  
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<any>(null);
  const [adminEmail, setAdminEmail] = useState("");
  const [whatsappMachakos, setWhatsappMachakos] = useState("");
  const [whatsappTala, setWhatsappTala] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedSubcategory, setSelectedSubcategory] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredProducts, setFilteredProducts] = useState(products);

  useEffect(() => {
    if (!adminLoading && !isAdmin) {
      navigate("/", { replace: true });
    }
  }, [isAdmin, adminLoading, navigate]);

  useEffect(() => {
    if (isAdmin) {
      fetchDeletedProducts();
      loadSettings();
    }
  }, [isAdmin]);

  // Filter products based on search query
  useEffect(() => {
    if (!searchQuery.trim()) {
      setFilteredProducts(products);
    } else {
      const filtered = products.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (product.subcategory && product.subcategory.toLowerCase().includes(searchQuery.toLowerCase()))
      );
      setFilteredProducts(filtered);
    }
  }, [products, searchQuery]);

  const loadSettings = async () => {
    try {
      const { data, error } = await supabase
        .from('app_settings')
        .select('admin_email, whatsapp_machakos, whatsapp_tala')
        .single();

      if (error) throw error;
      if (data) {
        setAdminEmail(data.admin_email || "");
        setWhatsappMachakos(data.whatsapp_machakos || "");
        setWhatsappTala(data.whatsapp_tala || "");
      }
    } catch (error) {
      console.error('Error loading settings:', error);
    }
  };

  const updateSettings = async () => {
    try {
      const { error } = await supabase
        .from('app_settings')
        .update({ 
          admin_email: adminEmail, 
          whatsapp_machakos: whatsappMachakos,
          whatsapp_tala: whatsappTala
        })
        .eq('id', (await supabase.from('app_settings').select('id').single()).data?.id);

      if (error) throw error;
      toast({ title: "Settings updated", description: "Admin settings have been saved" });
    } catch (error) {
      console.error('Error updating settings:', error);
      toast({ title: "Error", description: "Failed to update settings", variant: "destructive" });
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>, isEdit = false) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);

    const productData = {
      name: String(form.get("name") || ""),
      category: String(form.get("category") || ""),
      subcategory: String(form.get("subcategory") || ""),
      image_url: String(form.get("image_url") || ""),
      price_tala_retail: Number(form.get("price_tala_retail") || 0),
      price_tala_wholesale: Number(form.get("price_tala_wholesale") || 0),
      price_machakos_retail: Number(form.get("price_machakos_retail") || 0),
      price_machakos_wholesale: Number(form.get("price_machakos_wholesale") || 0),
      is_out_of_stock: Boolean(form.get("is_out_of_stock")),
    };

    try {
      if (isEdit && editingProduct) {
        await updateProduct(editingProduct.id, productData);
        setEditingProduct(null);
      } else {
        await addProduct(productData);
        setAddDialogOpen(false);
        setSelectedCategory("");
        setSelectedSubcategory("");
      }
    } catch (error) {
      // Error handling is done in the hook
    }
  };

  if (adminLoading || loading) {
    return <div className="container mx-auto py-10">Loading...</div>;
  }

  if (!isAdmin) {
    return null;
  }

  const kes = new Intl.NumberFormat("en-KE", { style: "currency", currency: "KES" });

  return (
    <>
      <Helmet>
        <title>Admin Dashboard | Bliss Beauty & Cosmetics</title>
        <meta name="description" content="Admin dashboard for managing products and settings" />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <Header />
      <main className="container mx-auto py-6 space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">Admin Dashboard</h1>
          <Dialog open={addDialogOpen} onOpenChange={(open) => {
            setAddDialogOpen(open);
            if (!open) {
              setSelectedCategory("");
              setSelectedSubcategory("");
            }
          }}>
            <DialogTrigger asChild>
              <Button><Plus className="w-4 h-4 mr-2" />Add Product</Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Add New Product</DialogTitle>
              </DialogHeader>
              <form onSubmit={(e) => handleSubmit(e, false)} className="grid gap-4">
                <div className="grid gap-4">
                  <div>
                    <Label htmlFor="name">Product Name</Label>
                    <Input id="name" name="name" required />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="category">Category</Label>
                      <Select name="category" value={selectedCategory} onValueChange={setSelectedCategory}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="makeup">Makeup</SelectItem>
                          <SelectItem value="skincare">Skincare</SelectItem>
                          <SelectItem value="hair">Hair</SelectItem>
                          <SelectItem value="fragrances">Fragrances</SelectItem>
                          <SelectItem value="nail-care">Nail Care</SelectItem>
                          <SelectItem value="bath-body">Bath & Body</SelectItem>
                          <SelectItem value="accessories">Accessories</SelectItem>
                          <SelectItem value="mens-grooming">Men's Grooming</SelectItem>
                          <SelectItem value="offers">Offers / New Arrivals</SelectItem>
                        </SelectContent>
                      </Select>
                      <Input type="hidden" name="category" value={selectedCategory} />
                    </div>
                    <div>
                      <Label htmlFor="subcategory">Subcategory</Label>
                      <Select name="subcategory" value={selectedSubcategory} onValueChange={setSelectedSubcategory}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select subcategory" />
                        </SelectTrigger>
                        <SelectContent>
                          {selectedCategory === "makeup" && (
                            <>
                              <SelectItem value="foundation">Foundation</SelectItem>
                              <SelectItem value="concealer">Concealer</SelectItem>
                              <SelectItem value="powder">Powder</SelectItem>
                              <SelectItem value="blush">Blush</SelectItem>
                              <SelectItem value="highlighter">Highlighter</SelectItem>
                              <SelectItem value="eyeshadow">Eyeshadow</SelectItem>
                              <SelectItem value="eyeliner">Eyeliner</SelectItem>
                              <SelectItem value="mascara">Mascara</SelectItem>
                              <SelectItem value="lashes">Lashes</SelectItem>
                              <SelectItem value="brows">Brows</SelectItem>
                              <SelectItem value="lipstick">Lipstick</SelectItem>
                              <SelectItem value="lip-gloss">Lip Gloss</SelectItem>
                              <SelectItem value="lip-liner">Lip Liner</SelectItem>
                              <SelectItem value="lip-balm">Lip Balm</SelectItem>
                              <SelectItem value="brushes">Brushes</SelectItem>
                              <SelectItem value="sponges">Sponges</SelectItem>
                              <SelectItem value="applicators">Applicators</SelectItem>
                            </>
                          )}
                          {selectedCategory === "skincare" && (
                            <>
                              <SelectItem value="face-wash">Face Wash</SelectItem>
                              <SelectItem value="makeup-removers">Makeup Removers</SelectItem>
                              <SelectItem value="toners">Toners</SelectItem>
                              <SelectItem value="day-cream">Day Cream</SelectItem>
                              <SelectItem value="night-cream">Night Cream</SelectItem>
                              <SelectItem value="lotions">Lotions</SelectItem>
                              <SelectItem value="serums">Serums</SelectItem>
                              <SelectItem value="oils">Oils</SelectItem>
                              <SelectItem value="masks">Masks</SelectItem>
                              <SelectItem value="exfoliators">Exfoliators</SelectItem>
                              <SelectItem value="sunscreen">Sunscreen</SelectItem>
                              <SelectItem value="after-sun-care">After Sun Care</SelectItem>
                            </>
                          )}
                          {selectedCategory === "hair" && (
                            <>
                              <SelectItem value="lace-front">Lace Front</SelectItem>
                              <SelectItem value="full-lace">Full Lace</SelectItem>
                              <SelectItem value="u-part">U-Part</SelectItem>
                              <SelectItem value="synthetic">Synthetic</SelectItem>
                              <SelectItem value="straight">Straight</SelectItem>
                              <SelectItem value="curly">Curly</SelectItem>
                              <SelectItem value="wavy">Wavy</SelectItem>
                              <SelectItem value="afro-textured">Afro-textured</SelectItem>
                              <SelectItem value="avvis">Avvis</SelectItem>
                              <SelectItem value="jibambe">Jibambe</SelectItem>
                              <SelectItem value="abuja">Abuja</SelectItem>
                              <SelectItem value="pamoja">Pamoja</SelectItem>
                              <SelectItem value="makeba">Makeba</SelectItem>
                              <SelectItem value="ponytails">Ponytails</SelectItem>
                              <SelectItem value="clip-ins">Clip-ins</SelectItem>
                              <SelectItem value="toppers">Toppers</SelectItem>
                              <SelectItem value="clips">Clips</SelectItem>
                              <SelectItem value="bands">Bands</SelectItem>
                              <SelectItem value="bonnets">Bonnets</SelectItem>
                            </>
                          )}
                          {selectedCategory === "fragrances" && (
                            <>
                              <SelectItem value="womens-perfume">Women's Perfume</SelectItem>
                              <SelectItem value="mens-cologne">Men's Cologne</SelectItem>
                              <SelectItem value="unisex-scents">Unisex Scents</SelectItem>
                              <SelectItem value="body-mists-sprays">Body Mists & Sprays</SelectItem>
                            </>
                          )}
                          {selectedCategory === "nail-care" && (
                            <>
                              <SelectItem value="gel">Gel</SelectItem>
                              <SelectItem value="matte">Matte</SelectItem>
                              <SelectItem value="glossy">Glossy</SelectItem>
                              <SelectItem value="glitter">Glitter</SelectItem>
                              <SelectItem value="acrylics">Acrylics</SelectItem>
                              <SelectItem value="press-ons">Press-ons</SelectItem>
                              <SelectItem value="tips">Tips</SelectItem>
                              <SelectItem value="files">Files</SelectItem>
                              <SelectItem value="buffers">Buffers</SelectItem>
                              <SelectItem value="uv-lamps">UV Lamps</SelectItem>
                              <SelectItem value="kits">Kits</SelectItem>
                              <SelectItem value="cuticle-oil">Cuticle Oil</SelectItem>
                              <SelectItem value="strengtheners">Strengtheners</SelectItem>
                              <SelectItem value="removers">Removers</SelectItem>
                            </>
                          )}
                          {selectedCategory === "bath-body" && (
                            <>
                              <SelectItem value="body-wash">Body Wash & Soaps</SelectItem>
                              <SelectItem value="body-lotions">Lotions & Creams</SelectItem>
                              <SelectItem value="scrubs">Scrubs & Exfoliators</SelectItem>
                              <SelectItem value="deodorants">Deodorants & Body Sprays</SelectItem>
                            </>
                          )}
                          {selectedCategory === "accessories" && (
                            <>
                              <SelectItem value="mirrors">Mirrors</SelectItem>
                              <SelectItem value="tweezers">Tweezers</SelectItem>
                              <SelectItem value="eyelash-curlers">Eyelash Curlers</SelectItem>
                              <SelectItem value="hair-clips">Hair Clips</SelectItem>
                              <SelectItem value="hair-bands">Hair Bands</SelectItem>
                              <SelectItem value="scarves">Scarves</SelectItem>
                              <SelectItem value="cosmetic-bags">Cosmetic Bags & Organizers</SelectItem>
                            </>
                          )}
                          {selectedCategory === "mens-grooming" && (
                            <>
                              <SelectItem value="beard-oils">Beard Oils</SelectItem>
                              <SelectItem value="beard-balms">Beard Balms</SelectItem>
                              <SelectItem value="beard-kits">Beard Kits</SelectItem>
                              <SelectItem value="razors">Razors</SelectItem>
                              <SelectItem value="shaving-creams">Shaving Creams</SelectItem>
                              <SelectItem value="aftershave">Aftershave</SelectItem>
                              <SelectItem value="hair-gels">Hair Gels</SelectItem>
                              <SelectItem value="hair-sprays">Hair Sprays</SelectItem>
                              <SelectItem value="hair-food">Hair Food</SelectItem>
                            </>
                          )}
                          {selectedCategory === "offers" && (
                            <>
                              <SelectItem value="special-deals">Special Deals</SelectItem>
                              <SelectItem value="clearance">Clearance</SelectItem>
                              <SelectItem value="newly-stocked">Newly Stocked</SelectItem>
                            </>
                          )}
                        </SelectContent>
                      </Select>
                      <Input type="hidden" name="subcategory" value={selectedSubcategory} />
                    </div>
                  </div>
                </div>
                  <div>
                    <Label htmlFor="image_url">Image URL</Label>
                    <Input id="image_url" name="image_url" type="url" />
                  </div>
                  <div className="flex items-center space-x-2">
                    <input type="checkbox" id="is_out_of_stock" name="is_out_of_stock" className="rounded border-gray-300" />
                    <Label htmlFor="is_out_of_stock">Out of Stock</Label>
                  </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="price_tala_retail">Tala Retail (KES)</Label>
                    <Input id="price_tala_retail" name="price_tala_retail" type="number" step="0.01" min="0" required />
                  </div>
                  <div>
                    <Label htmlFor="price_tala_wholesale">Tala Wholesale (KES)</Label>
                    <Input id="price_tala_wholesale" name="price_tala_wholesale" type="number" step="0.01" min="0" required />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="price_machakos_retail">Machakos Retail (KES)</Label>
                    <Input id="price_machakos_retail" name="price_machakos_retail" type="number" step="0.01" min="0" required />
                  </div>
                  <div>
                    <Label htmlFor="price_machakos_wholesale">Machakos Wholesale (KES)</Label>
                    <Input id="price_machakos_wholesale" name="price_machakos_wholesale" type="number" step="0.01" min="0" required />
                  </div>
                </div>
                <Button type="submit">Add Product</Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        <Tabs defaultValue="products" className="space-y-4">
          <TabsList>
            <TabsTrigger value="products">Products ({products.length})</TabsTrigger>
            <TabsTrigger value="search">Search</TabsTrigger>
            <TabsTrigger value="trash">Trash ({deletedProducts.length})</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          <TabsContent value="search" className="space-y-4">
            <div className="mb-4">
              <div className="relative">
                <Input
                  type="text"
                  placeholder="Search products by name, category, or subcategory..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
                <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                  <svg className="h-4 w-4 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="grid gap-4">
              {filteredProducts.map((product) => (
                <Card key={product.id}>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        {product.image_url && (
                          <img 
                            src={product.image_url} 
                            alt={product.name}
                            className="w-16 h-16 object-cover rounded"
                          />
                        )}
                          <div>
                            <h3 className="font-semibold">{product.name}</h3>
                            <div className="flex gap-2 mb-1">
                              <Badge variant="secondary">{product.category}</Badge>
                              {product.subcategory && <Badge variant="outline">{product.subcategory}</Badge>}
                              {product.is_out_of_stock && <Badge variant="destructive">Out of Stock</Badge>}
                            </div>
                            <div className="text-sm text-muted-foreground mt-1">
                              Tala: {kes.format(product.price_tala_retail)} / {kes.format(product.price_tala_wholesale)} | 
                              Machakos: {kes.format(product.price_machakos_retail)} / {kes.format(product.price_machakos_wholesale)}
                            </div>
                          </div>
                      </div>
                      <div className="flex gap-2">
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => setEditingProduct(product)}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => deleteProduct(product.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
              {filteredProducts.length === 0 && searchQuery && (
                <div className="text-center py-8 text-muted-foreground">
                  No products found matching "{searchQuery}"
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="products" className="space-y-4">
            <div className="grid gap-4">
              {products.map((product) => (
                <Card key={product.id}>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        {product.image_url && (
                          <img 
                            src={product.image_url} 
                            alt={product.name}
                            className="w-16 h-16 object-cover rounded"
                          />
                        )}
                          <div>
                            <h3 className="font-semibold">{product.name}</h3>
                            <div className="flex gap-2 mb-1">
                              <Badge variant="secondary">{product.category}</Badge>
                              {product.subcategory && <Badge variant="outline">{product.subcategory}</Badge>}
                              {product.is_out_of_stock && <Badge variant="destructive">Out of Stock</Badge>}
                            </div>
                            <div className="text-sm text-muted-foreground mt-1">
                              Tala: {kes.format(product.price_tala_retail)} / {kes.format(product.price_tala_wholesale)} | 
                              Machakos: {kes.format(product.price_machakos_retail)} / {kes.format(product.price_machakos_wholesale)}
                            </div>
                          </div>
                      </div>
                      <div className="flex gap-2">
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => setEditingProduct(product)}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => deleteProduct(product.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="trash" className="space-y-4">
            <div className="grid gap-4">
              {deletedProducts.map((product) => (
                <Card key={product.id} className="opacity-75">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        {product.image_url && (
                          <img 
                            src={product.image_url} 
                            alt={product.name}
                            className="w-16 h-16 object-cover rounded grayscale"
                          />
                        )}
                        <div>
                          <h3 className="font-semibold line-through">{product.name}</h3>
                          <div className="flex gap-2">
                            <Badge variant="outline">{product.category}</Badge>
                            {product.subcategory && <Badge variant="outline">{product.subcategory}</Badge>}
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => restoreProduct(product.id)}
                        >
                          <Undo className="w-4 h-4 mr-1" />Restore
                        </Button>
                        <Button 
                          variant="destructive" 
                          size="sm"
                          onClick={() => permanentlyDeleteProduct(product.id)}
                        >
                          Delete Forever
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="settings" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>App Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="admin-email">Admin Email</Label>
                  <Input 
                    id="admin-email"
                    type="email"
                    value={adminEmail}
                    onChange={(e) => setAdminEmail(e.target.value)}
                    placeholder="admin@example.com"
                  />
                  <p className="text-sm text-muted-foreground mt-1">
                    Users with this email will have admin access
                  </p>
                </div>
                <div>
                  <Label htmlFor="whatsapp-machakos">WhatsApp Number - Machakos</Label>
                  <Input 
                    id="whatsapp-machakos"
                    type="tel"
                    value={whatsappMachakos}
                    onChange={(e) => setWhatsappMachakos(e.target.value)}
                    placeholder="+254700000000"
                  />
                  <p className="text-sm text-muted-foreground mt-1">
                    Include country code (e.g., +254700000000)
                  </p>
                </div>
                <div>
                  <Label htmlFor="whatsapp-tala">WhatsApp Number - Tala</Label>
                  <Input 
                    id="whatsapp-tala"
                    type="tel"
                    value={whatsappTala}
                    onChange={(e) => setWhatsappTala(e.target.value)}
                    placeholder="+254700000000"
                  />
                  <p className="text-sm text-muted-foreground mt-1">
                    Include country code (e.g., +254700000000)
                  </p>
                </div>
                <Button onClick={updateSettings}>Save Settings</Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Edit Product Dialog */}
        {editingProduct && (
          <Dialog open={!!editingProduct} onOpenChange={() => setEditingProduct(null)}>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Edit Product</DialogTitle>
              </DialogHeader>
              <form onSubmit={(e) => handleSubmit(e, true)} className="grid gap-4">
                <div className="grid gap-4">
                  <div>
                    <Label htmlFor="edit-name">Product Name</Label>
                    <Input id="edit-name" name="name" defaultValue={editingProduct.name} required />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="edit-category">Category</Label>
                      <Select name="category" defaultValue={editingProduct.category}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="makeup">Makeup</SelectItem>
                          <SelectItem value="skincare">Skincare</SelectItem>
                          <SelectItem value="hair">Hair</SelectItem>
                          <SelectItem value="fragrances">Fragrances</SelectItem>
                          <SelectItem value="nail-care">Nail Care</SelectItem>
                          <SelectItem value="bath-body">Bath & Body</SelectItem>
                          <SelectItem value="accessories">Accessories</SelectItem>
                          <SelectItem value="mens-grooming">Men's Grooming</SelectItem>
                          <SelectItem value="offers">Offers / New Arrivals</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="edit-subcategory">Subcategory</Label>
                      <Select name="subcategory" defaultValue={editingProduct.subcategory || ""}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select subcategory" />
                        </SelectTrigger>
                        <SelectContent>
                          {editingProduct.category === "makeup" && (
                            <>
                              <SelectItem value="foundation">Foundation</SelectItem>
                              <SelectItem value="concealer">Concealer</SelectItem>
                              <SelectItem value="powder">Powder</SelectItem>
                              <SelectItem value="blush">Blush</SelectItem>
                              <SelectItem value="highlighter">Highlighter</SelectItem>
                              <SelectItem value="eyeshadow">Eyeshadow</SelectItem>
                              <SelectItem value="eyeliner">Eyeliner</SelectItem>
                              <SelectItem value="mascara">Mascara</SelectItem>
                              <SelectItem value="lashes">Lashes</SelectItem>
                              <SelectItem value="brows">Brows</SelectItem>
                              <SelectItem value="lipstick">Lipstick</SelectItem>
                              <SelectItem value="lip-gloss">Lip Gloss</SelectItem>
                              <SelectItem value="lip-liner">Lip Liner</SelectItem>
                              <SelectItem value="lip-balm">Lip Balm</SelectItem>
                              <SelectItem value="brushes">Brushes</SelectItem>
                              <SelectItem value="sponges">Sponges</SelectItem>
                              <SelectItem value="applicators">Applicators</SelectItem>
                            </>
                          )}
                          {editingProduct.category === "skincare" && (
                            <>
                              <SelectItem value="face-wash">Face Wash</SelectItem>
                              <SelectItem value="makeup-removers">Makeup Removers</SelectItem>
                              <SelectItem value="toners">Toners</SelectItem>
                              <SelectItem value="day-cream">Day Cream</SelectItem>
                              <SelectItem value="night-cream">Night Cream</SelectItem>
                              <SelectItem value="lotions">Lotions</SelectItem>
                              <SelectItem value="serums">Serums</SelectItem>
                              <SelectItem value="oils">Oils</SelectItem>
                              <SelectItem value="masks">Masks</SelectItem>
                              <SelectItem value="exfoliators">Exfoliators</SelectItem>
                              <SelectItem value="sunscreen">Sunscreen</SelectItem>
                              <SelectItem value="after-sun-care">After Sun Care</SelectItem>
                            </>
                          )}
                          {editingProduct.category === "hair" && (
                            <>
                              <SelectItem value="lace-front">Lace Front</SelectItem>
                              <SelectItem value="full-lace">Full Lace</SelectItem>
                              <SelectItem value="u-part">U-Part</SelectItem>
                              <SelectItem value="synthetic">Synthetic</SelectItem>
                              <SelectItem value="straight">Straight</SelectItem>
                              <SelectItem value="curly">Curly</SelectItem>
                              <SelectItem value="wavy">Wavy</SelectItem>
                              <SelectItem value="afro-textured">Afro-textured</SelectItem>
                              <SelectItem value="avvis">Avvis</SelectItem>
                              <SelectItem value="jibambe">Jibambe</SelectItem>
                              <SelectItem value="abuja">Abuja</SelectItem>
                              <SelectItem value="pamoja">Pamoja</SelectItem>
                              <SelectItem value="makeba">Makeba</SelectItem>
                              <SelectItem value="ponytails">Ponytails</SelectItem>
                              <SelectItem value="clip-ins">Clip-ins</SelectItem>
                              <SelectItem value="toppers">Toppers</SelectItem>
                              <SelectItem value="clips">Clips</SelectItem>
                              <SelectItem value="bands">Bands</SelectItem>
                              <SelectItem value="bonnets">Bonnets</SelectItem>
                            </>
                          )}
                          {editingProduct.category === "fragrances" && (
                            <>
                              <SelectItem value="womens-perfume">Women's Perfume</SelectItem>
                              <SelectItem value="mens-cologne">Men's Cologne</SelectItem>
                              <SelectItem value="unisex-scents">Unisex Scents</SelectItem>
                              <SelectItem value="body-mists-sprays">Body Mists & Sprays</SelectItem>
                            </>
                          )}
                          {editingProduct.category === "nail-care" && (
                            <>
                              <SelectItem value="gel">Gel</SelectItem>
                              <SelectItem value="matte">Matte</SelectItem>
                              <SelectItem value="glossy">Glossy</SelectItem>
                              <SelectItem value="glitter">Glitter</SelectItem>
                              <SelectItem value="acrylics">Acrylics</SelectItem>
                              <SelectItem value="press-ons">Press-ons</SelectItem>
                              <SelectItem value="tips">Tips</SelectItem>
                              <SelectItem value="files">Files</SelectItem>
                              <SelectItem value="buffers">Buffers</SelectItem>
                              <SelectItem value="uv-lamps">UV Lamps</SelectItem>
                              <SelectItem value="kits">Kits</SelectItem>
                              <SelectItem value="cuticle-oil">Cuticle Oil</SelectItem>
                              <SelectItem value="strengtheners">Strengtheners</SelectItem>
                              <SelectItem value="removers">Removers</SelectItem>
                            </>
                          )}
                          {editingProduct.category === "bath-body" && (
                            <>
                              <SelectItem value="body-wash">Body Wash & Soaps</SelectItem>
                              <SelectItem value="body-lotions">Lotions & Creams</SelectItem>
                              <SelectItem value="scrubs">Scrubs & Exfoliators</SelectItem>
                              <SelectItem value="deodorants">Deodorants & Body Sprays</SelectItem>
                            </>
                          )}
                          {editingProduct.category === "accessories" && (
                            <>
                              <SelectItem value="mirrors">Mirrors</SelectItem>
                              <SelectItem value="tweezers">Tweezers</SelectItem>
                              <SelectItem value="eyelash-curlers">Eyelash Curlers</SelectItem>
                              <SelectItem value="hair-clips">Hair Clips</SelectItem>
                              <SelectItem value="hair-bands">Hair Bands</SelectItem>
                              <SelectItem value="scarves">Scarves</SelectItem>
                              <SelectItem value="cosmetic-bags">Cosmetic Bags & Organizers</SelectItem>
                            </>
                          )}
                          {editingProduct.category === "mens-grooming" && (
                            <>
                              <SelectItem value="beard-oils">Beard Oils</SelectItem>
                              <SelectItem value="beard-balms">Beard Balms</SelectItem>
                              <SelectItem value="beard-kits">Beard Kits</SelectItem>
                              <SelectItem value="razors">Razors</SelectItem>
                              <SelectItem value="shaving-creams">Shaving Creams</SelectItem>
                              <SelectItem value="aftershave">Aftershave</SelectItem>
                              <SelectItem value="hair-gels">Hair Gels</SelectItem>
                              <SelectItem value="hair-sprays">Hair Sprays</SelectItem>
                              <SelectItem value="hair-food">Hair Food</SelectItem>
                            </>
                          )}
                          {editingProduct.category === "offers" && (
                            <>
                              <SelectItem value="special-deals">Special Deals</SelectItem>
                              <SelectItem value="clearance">Clearance</SelectItem>
                              <SelectItem value="newly-stocked">Newly Stocked</SelectItem>
                            </>
                          )}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
                <div>
                  <Label htmlFor="edit-image_url">Image URL</Label>
                  <Input id="edit-image_url" name="image_url" type="url" defaultValue={editingProduct.image_url || ""} />
                </div>
                <div className="flex items-center space-x-2">
                  <input 
                    type="checkbox" 
                    id="edit-is_out_of_stock" 
                    name="is_out_of_stock" 
                    defaultChecked={editingProduct.is_out_of_stock || false}
                    className="rounded border-gray-300" 
                  />
                  <Label htmlFor="edit-is_out_of_stock">Out of Stock</Label>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="edit-price_tala_retail">Tala Retail (KES)</Label>
                    <Input id="edit-price_tala_retail" name="price_tala_retail" type="number" step="0.01" min="0" defaultValue={editingProduct.price_tala_retail} required />
                  </div>
                  <div>
                    <Label htmlFor="edit-price_tala_wholesale">Tala Wholesale (KES)</Label>
                    <Input id="edit-price_tala_wholesale" name="price_tala_wholesale" type="number" step="0.01" min="0" defaultValue={editingProduct.price_tala_wholesale} required />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="edit-price_machakos_retail">Machakos Retail (KES)</Label>
                    <Input id="edit-price_machakos_retail" name="price_machakos_retail" type="number" step="0.01" min="0" defaultValue={editingProduct.price_machakos_retail} required />
                  </div>
                  <div>
                    <Label htmlFor="edit-price_machakos_wholesale">Machakos Wholesale (KES)</Label>
                    <Input id="edit-price_machakos_wholesale" name="price_machakos_wholesale" type="number" step="0.01" min="0" defaultValue={editingProduct.price_machakos_wholesale} required />
                  </div>
                </div>
                <Button type="submit">Update Product</Button>
              </form>
            </DialogContent>
          </Dialog>
        )}
      </main>
    </>
  );
};

export default Admin;