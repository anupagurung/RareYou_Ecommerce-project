'use client';

import { useEffect, useState } from "react";
import Card from "./_components/card";
import { Package, ShoppingBag, Users, DollarSign } from "lucide-react";
import { getProducts } from "@/api/products";

export default function DashboardPage() {
  const [stats, setStats] = useState({
    products: 0,
    orders: 0,
    users: 0,
    revenue: 0,
  });

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await getProducts();
        const products = response.data?.products || response.data || [];

        const totalRevenue = products.reduce(
          (sum, p) => sum + (p.price * (p.soldQuantity || 0)),
          0
        );

        setStats({
          products: products.length,
          orders: Math.floor(products.length * 2.5),
          users:5,
          revenue: totalRevenue,
        });
      } catch (err) {
        console.error("Error fetching dashboard data:", err);
      }
    }
    fetchData();
  }, []);

  const cards = [
    { title: "Total Products", value: stats.products, icon: Package, color: "bg-purple-600" },
    { title: "Total Orders", value: stats.orders, icon: ShoppingBag, color: "bg-blue-600" },
    { title: "Total Users", value: stats.users, icon: Users, color: "bg-green-600" },
    { title: "Revenue", value: `$${stats.revenue.toLocaleString()}`, icon: DollarSign, color: "bg-yellow-500" },
  ];

  return (
    <div className="p-6">
      <h1 className="text-3xl font-semibold text-gray-800 mb-6">Dashboard Overview</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card) => (
          <Card
            key={card.title}
            title={card.title}
            value={card.value}
            icon={card.icon}
            color={card.color}
          />
        ))}
      </div>

      <div className="mt-10 bg-white p-6 rounded-xl shadow-sm border">
        <h2 className="text-xl font-semibold text-gray-700 mb-3">Recent Activity</h2>
        <p className="text-gray-500 text-sm">
          Charts, analytics, and order trends will appear here.
        </p>
      </div>
    </div>
  );
}
