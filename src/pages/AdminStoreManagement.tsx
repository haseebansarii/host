
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ProductEditModal from "@/components/admin/ProductEditModal";
import StoreHeader from "@/components/admin/StoreHeader";
import ProductCard from "@/components/admin/ProductCard";
import EmptyProductsState from "@/components/admin/EmptyProductsState";
import { useStoreManagement } from "@/hooks/useStoreManagement";

const AdminStoreManagement = () => {
  const {
    searchTerm,
    setSearchTerm,
    loading,
    editingProduct,
    showEditModal,
    setShowEditModal,
    filteredProducts,
    handleEdit,
    handleAddNew,
    handleDelete,
    fetchProducts,
    formatCurrency,
    getStatusColor,
  } = useStoreManagement();

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-foreground">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      
      <div className="px-6 py-16">
        <div className="max-w-7xl mx-auto">
          <StoreHeader 
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            onAddNew={handleAddNew}
          />

          {filteredProducts.length === 0 ? (
            <EmptyProductsState 
              searchTerm={searchTerm}
              onAddNew={handleAddNew}
            />
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                  formatCurrency={formatCurrency}
                  getStatusColor={getStatusColor}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      <ProductEditModal
        product={editingProduct}
        isOpen={showEditModal}
        onClose={() => setShowEditModal(false)}
        onSave={fetchProducts}
      />
      
      <Footer />
    </div>
  );
};

export default AdminStoreManagement;
