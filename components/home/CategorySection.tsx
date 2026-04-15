import Image from "next/image";
import { Category } from "@/types";

interface CategorySectionProps {
  categories: Category[];
}

export const CategorySection = ({ categories }: CategorySectionProps) => (
  <section>
    <h2 className="text-2xl font-bold text-slate-900">Top Categories</h2>
    <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
      {categories.map((category) => (
        <div
          key={category.id}
          className="group cursor-pointer overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
        >
          <div className="relative h-24">
            <Image src={category.image} alt={category.name} fill className="object-cover transition duration-300 group-hover:scale-105" />
          </div>
          <p className="px-3 py-3 text-center text-sm font-semibold text-slate-700">{category.name}</p>
        </div>
      ))}
    </div>
  </section>
);
