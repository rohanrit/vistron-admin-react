import { products } from '@/data/users'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'

export function ProductsPage() {
  return (
    <div className='space-y-6'>
      <div>
        <h1 className='text-3xl font-bold'>Products</h1>
        <p className='mt-2 text-[var(--text-muted)]'>
          Manage your product inventory.
        </p>
      </div>

      <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
        {products.map((product) => (
          <Card key={product.id}>
            <CardContent className='pt-6'>
              <h3 className='font-semibold'>{product.name}</h3>
              <p className='text-sm text-[var(--text-muted)]'>
                {product.category}
              </p>
              <div className='mt-4 flex items-center justify-between'>
                <span className='text-xl font-bold'>${product.price}</span>
                <Badge
                  variant={
                    product.stock > 50
                      ? 'success'
                      : product.stock > 20
                        ? 'warning'
                        : 'destructive'
                  }
                >
                  {product.stock} in stock
                </Badge>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
