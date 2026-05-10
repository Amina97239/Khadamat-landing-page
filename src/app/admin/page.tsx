"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Database } from "@/types/database";

type Customer = Database["public"]["Tables"]["customers"]["Row"];
type Provider = Database["public"]["Tables"]["providers"]["Row"];

export default function AdminPage() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [providers, setProviders] = useState<Provider[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      const { data: custData } = await supabase.from("customers").select("*").order("created_at", { ascending: false });
      const { data: provData } = await supabase.from("providers").select("*").order("created_at", { ascending: false });

      if (custData) setCustomers(custData);
      if (provData) setProviders(provData);
      setLoading(false);
    }
    fetchData();
  }, []);

  if (loading) return <div className="p-8 text-center">جاري التحميل...</div>;

  return (
    <div className="p-8 bg-gray-50 min-h-screen" dir="rtl">
      <h1 className="text-3xl font-bold mb-8">لوحة التحكم (MVP)</h1>

      <div className="space-y-12">
        <section>
          <h2 className="text-2xl font-bold mb-4 text-blue-600">طلبات العملاء ({customers.length})</h2>
          <div className="bg-white rounded-xl shadow overflow-x-auto">
            <table className="w-full text-right border-collapse">
              <thead>
                <tr className="bg-gray-100 border-b">
                  <th className="p-4">الاسم</th>
                  <th className="p-4">الهاتف</th>
                  <th className="p-4">المدينة</th>
                  <th className="p-4">الخدمة</th>
                  <th className="p-4">التاريخ</th>
                </tr>
              </thead>
              <tbody>
                {customers.map((c) => (
                  <tr key={c.id} className="border-b hover:bg-gray-50">
                    <td className="p-4">{c.name}</td>
                    <td className="p-4">{c.phone}</td>
                    <td className="p-4">{c.city}</td>
                    <td className="p-4">{c.service_needed}</td>
                    <td className="p-4 text-sm text-gray-500">{new Date(c.created_at).toLocaleDateString("ar-SA")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4 text-green-600">مزودو الخدمات ({providers.length})</h2>
          <div className="bg-white rounded-xl shadow overflow-x-auto">
            <table className="w-full text-right border-collapse">
              <thead>
                <tr className="bg-gray-100 border-b">
                  <th className="p-4">الاسم</th>
                  <th className="p-4">الهاتف</th>
                  <th className="p-4">المدينة</th>
                  <th className="p-4">نوع الخدمة</th>
                  <th className="p-4">الخبرة</th>
                  <th className="p-4">التاريخ</th>
                </tr>
              </thead>
              <tbody>
                {providers.map((p) => (
                  <tr key={p.id} className="border-b hover:bg-gray-50">
                    <td className="p-4">{p.name}</td>
                    <td className="p-4">{p.phone}</td>
                    <td className="p-4">{p.city}</td>
                    <td className="p-4">{p.service_type}</td>
                    <td className="p-4">{p.years_experience} سنة</td>
                    <td className="p-4 text-sm text-gray-500">{new Date(p.created_at).toLocaleDateString("ar-SA")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
