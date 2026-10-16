import AdminHeader from "@/components/admin/AdminHeader";
import ProductForm from "@/components/admin/ProductForm";

export default function NewProductPage() {
  return (
    <main className="min-h-screen bg-ink px-6 py-10">
      <div className="mx-auto max-w-5xl">
        <AdminHeader />
        <h2 className="mt-10 font-display text-3xl">Add New Perfume</h2>
        <ProductForm />
      </div>
    </main>
  );
}