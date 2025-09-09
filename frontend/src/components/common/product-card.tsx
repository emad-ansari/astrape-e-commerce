import type React from "react"

import { ArrowUpRight, Plus } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useCart } from "@/hooks/use-cart"
// import { useToast } from "@/hooks/use-toast"
import type { Product } from "@/lib/products"
import { Link } from "react-router-dom"

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart()
//   const { toast } = useToast()

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    addItem(product)
    // toast({
    //   title: "Added to cart",
    //   description: `${product.name} has been added to your cart.`,
    // })
  }

  return (
    <Card className="group overflow-hidden border-0 shadow-none hover:shadow-lg transition-all duration-300 bg-white rounded-2xl card-hover">
      <CardContent className="p-0">
        <div className="relative aspect-square bg-gray-50/50 overflow-hidden rounded-t-2xl">
          <img
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            className="object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
            <Button
              size="icon"
              variant="secondary"
              className="bg-white/90 backdrop-blur-sm hover:bg-white shadow-lg rounded-full"
              asChild
            >
              <Link to={`/product/${product.id}`}>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button
              size="icon"
              className="bg-black hover:bg-gray-800 text-white shadow-lg rounded-full btn-hover"
              onClick={handleAddToCart}
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>
        </div>
        <div className="p-6">
          <h3 className="font-semibold text-lg text-gray-900 mb-2 leading-tight">{product.name}</h3>
          <p className="text-gray-600 font-medium text-base">USD ${product.price.toFixed(2)}</p>
        </div>
      </CardContent>
    </Card>
  )
}
