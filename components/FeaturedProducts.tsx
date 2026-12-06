import { ArrowRight } from 'lucide-react';
import Section from './Section';
import SectionHeading from './SectionHeading';
import Button from './Button';
import ProductCard from './ProductCard';
import { featuredProducts } from '@/lib/products';

export default function FeaturedProducts() {
    return (
        <Section id="work" aura>
            <SectionHeading
                eyebrow="Our products"
                title="What we've built"
                description="Apps, AI products, internal engineering tools, and pipelines built end to end."
            />
            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {featuredProducts.map((product) => (
                    <ProductCard key={product.slug} product={product} />
                ))}
            </div>
            <div className="mt-12 text-center">
                <Button href="/products" variant="outline" trailingIcon={<ArrowRight className="h-4 w-4" />}>
                    See all products
                </Button>
            </div>
        </Section>
    );
}
