import { useTheme } from "@/components/theme-provider"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Sun, Moon, Star } from "lucide-react"
import { useState } from "react"

const products = [
  {
    id: 1,
    name: "Premium Workspace",
    price: 299.99,
    description: "Transform your home office with our premium workspace collection. Featuring ergonomic design and sustainable materials for enhanced productivity.",
    image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
    badge: "Featured",
    badgeColor: "bg-indigo-500",
    rating: 5
  },
  {
    id: 2,
    name: "Wireless Audio Pro",
    price: 199.99,
    description: "Experience crystal-clear audio with our noise-canceling wireless headphones. Perfect for music lovers and professionals seeking premium sound quality.",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
    badge: "Best Seller",
    badgeColor: "bg-green-500",
    rating: 4
  },
  {
    id: 3,
    name: "Smart Fitness Watch",
    price: 349.99,
    description: "Track your fitness goals with advanced health monitoring and GPS capabilities. Sleek design meets cutting-edge technology for the active lifestyle.",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
    badge: "New",
    badgeColor: "bg-purple-500",
    rating: 5
  }
]

export default function Home() {
  const { theme, setTheme } = useTheme()
  const [addedToCart, setAddedToCart] = useState<number | null>(null)

  const handleAddToCart = (productId: number) => {
    setAddedToCart(productId)
    setTimeout(() => setAddedToCart(null), 1500)
  }

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light")
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors duration-300">
      <div className="container mx-auto px-4 py-8">
        {/* Theme Toggle */}
        <div className="flex justify-center mb-12">
          <Button
            onClick={toggleTheme}
            variant="outline"
            size="lg"
            className="flex items-center gap-3 px-6 py-3 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-600 rounded-full shadow-lg hover:shadow-xl font-medium transition-all duration-300 hover:scale-95"
            data-testid="button-theme-toggle"
          >
            {theme === "light" ? (
              <>
                <Sun className="h-5 w-5 text-yellow-500" />
                <span>Switch to Dark</span>
              </>
            ) : (
              <>
                <Moon className="h-5 w-5 text-blue-400" />
                <span>Switch to Light</span>
              </>
            )}
          </Button>
        </div>

        {/* Header */}
        <div className="text-center mb-16 opacity-0 animate-fade-in-up">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-800 dark:text-white mb-4">
            Premium Collection
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            Discover our carefully curated selection of exceptional products designed for modern living
          </p>
        </div>

        {/* Product Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {products.map((product, index) => (
            <Card
              key={product.id}
              className="card-hover-effect bg-white dark:bg-slate-800 rounded-2xl shadow-lg dark:shadow-2xl overflow-hidden opacity-0 animate-fade-in-up border border-slate-100 dark:border-slate-700 transition-all duration-300 hover:transform hover:-translate-y-2 hover:scale-105"
              style={{ animationDelay: `${(index + 1) * 0.1}s` }}
              data-testid={`card-product-${product.id}`}
            >
              <div className="relative overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="product-image w-full h-64 object-cover transition-transform duration-400 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4">
                  <span className={`${product.badgeColor} text-white px-3 py-1 rounded-full text-sm font-medium`}>
                    {product.badge}
                  </span>
                </div>
              </div>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-semibold text-slate-800 dark:text-white" data-testid={`text-product-name-${product.id}`}>
                    {product.name}
                  </h3>
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${i < product.rating ? "fill-current" : ""}`}
                      />
                    ))}
                  </div>
                </div>
                <p className="text-slate-600 dark:text-slate-300 mb-4 leading-relaxed" data-testid={`text-product-description-${product.id}`}>
                  {product.description}
                </p>
                <div className="flex items-center justify-between">
                  <div className="text-2xl font-bold text-indigo-600 dark:text-indigo-400" data-testid={`text-product-price-${product.id}`}>
                    ${product.price}
                  </div>
                  <Button
                    onClick={() => handleAddToCart(product.id)}
                    className={`px-6 py-2 rounded-lg font-medium transition-colors duration-200 ${
                      addedToCart === product.id
                        ? "bg-green-500 hover:bg-green-600"
                        : "bg-indigo-600 hover:bg-indigo-700"
                    } text-white focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2`}
                    data-testid={`button-add-to-cart-${product.id}`}
                  >
                    {addedToCart === product.id ? "Added!" : "Add to Cart"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16 opacity-0 animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-8 rounded-2xl text-white max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold mb-4">Explore Our Full Collection</h2>
            <p className="mb-6 opacity-90">Discover hundreds of premium products designed to enhance your lifestyle</p>
            <Button
              className="bg-white text-indigo-600 hover:bg-slate-100 px-8 py-3 rounded-lg font-semibold transition-colors duration-200 focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-indigo-600"
              data-testid="button-view-all-products"
            >
              View All Products
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
