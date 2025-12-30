"use client";

import React from "react";
import { Package, ShoppingCart, Users, DollarSign, TrendingUp, ArrowUpRight } from "lucide-react";

const stats = [
  { name: "Total Revenue", value: "₹0", icon: DollarSign, change: "+0%", changeType: "positive" },
  { name: "Total Orders", value: "0", icon: ShoppingCart, change: "+0%", changeType: "positive" },
  { name: "Total Products", value: "0", icon: Package, change: "+0%", changeType: "neutral" },
  { name: "Total Customers", value: "0", icon: Users, change: "+0%", changeType: "positive" },
];

export default function AdminDashboard() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-1">Welcome to your admin dashboard</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div
            key={stat.name}
            className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <div className="p-2 bg-gray-100 rounded-lg">
                <stat.icon size={20} className="text-gray-700" />
              </div>
              <span className={`flex items-center text-sm font-medium ${
                stat.changeType === "positive" ? "text-green-600" :
                stat.changeType === "negative" ? "text-red-600" : "text-gray-600"
              }`}>
                {stat.change}
                <ArrowUpRight size={14} className="ml-1" />
              </span>
            </div>
            <div className="mt-4">
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              <p className="text-sm text-gray-500 mt-1">{stat.name}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Recent Orders</h2>
            <a href="/admin/orders" className="text-sm text-blue-600 hover:underline">
              View all
            </a>
          </div>
          <div className="text-center py-12 text-gray-500">
            <ShoppingCart size={48} className="mx-auto mb-4 text-gray-300" />
            <p>No orders yet</p>
            <p className="text-sm mt-1">Orders will appear here once customers start purchasing</p>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Quick Actions</h2>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <a
              href="/admin/products/new"
              className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:border-black hover:bg-gray-50 transition-colors"
            >
              <Package size={24} className="mb-2 text-gray-700" />
              <span className="text-sm font-medium text-gray-900">Add Product</span>
            </a>
            <a
              href="/admin/categories"
              className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:border-black hover:bg-gray-50 transition-colors"
            >
              <TrendingUp size={24} className="mb-2 text-gray-700" />
              <span className="text-sm font-medium text-gray-900">Categories</span>
            </a>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-br from-black to-gray-800 rounded-xl p-8 text-white">
        <h2 className="text-xl font-semibold mb-2">Get Started</h2>
        <p className="text-gray-300 mb-6">
          Start by adding your first product to your store. You can manage products, categories, and orders from this dashboard.
        </p>
        <a
          href="/admin/products/new"
          className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black rounded-lg font-medium hover:bg-gray-100 transition-colors"
        >
          <Package size={18} />
          Add Your First Product
        </a>
      </div>
    </div>
  );
}
