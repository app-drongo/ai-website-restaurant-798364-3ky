'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ChefHat, Star, Clock, Flame, Leaf, Award } from 'lucide-react';

interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  isSignature?: boolean;
  isSpicy?: boolean;
  isVegetarian?: boolean;
  prepTime?: string;
  rating?: number;
  image?: string;
}

const menuData: MenuItem[] = [
  {
    id: '1',
    name: 'Truffle Risotto',
    description: 'Creamy Arborio rice with black truffle, wild mushrooms, and aged Parmesan',
    price: 38,
    category: 'appetizers',
    isSignature: true,
    isVegetarian: true,
    prepTime: '25 min',
    rating: 4.9,
  },
  {
    id: '2',
    name: 'Seared Scallops',
    description: 'Pan-seared diver scallops with cauliflower purée and pancetta crisps',
    price: 42,
    category: 'appetizers',
    prepTime: '15 min',
    rating: 4.8,
  },
  {
    id: '3',
    name: 'Wagyu Beef Tenderloin',
    description: 'Grade A5 Wagyu with roasted bone marrow, seasonal vegetables, and red wine jus',
    price: 85,
    category: 'mains',
    isSignature: true,
    prepTime: '30 min',
    rating: 5.0,
  },
  {
    id: '4',
    name: 'Chilean Sea Bass',
    description: 'Miso-glazed sea bass with forbidden rice and Asian greens',
    price: 48,
    category: 'mains',
    prepTime: '20 min',
    rating: 4.7,
  },
  {
    id: '5',
    name: 'Duck Confit',
    description: 'Slow-cooked duck leg with cherry gastrique and roasted fingerling potatoes',
    price: 36,
    category: 'mains',
    prepTime: '35 min',
    rating: 4.6,
  },
  {
    id: '6',
    name: 'Spicy Tuna Tartare',
    description: 'Fresh yellowfin tuna with avocado, sesame, and sriracha aioli',
    price: 24,
    category: 'appetizers',
    isSpicy: true,
    prepTime: '10 min',
    rating: 4.5,
  },
  {
    id: '7',
    name: 'Chocolate Soufflé',
    description: 'Warm dark chocolate soufflé with vanilla bean ice cream',
    price: 16,
    category: 'desserts',
    isSignature: true,
    prepTime: '25 min',
    rating: 4.9,
  },
  {
    id: '8',
    name: 'Crème Brûlée Trio',
    description: 'Classic vanilla, lavender honey, and espresso crème brûlée',
    price: 14,
    category: 'desserts',
    prepTime: '5 min',
    rating: 4.4,
  },
];

export default function Restaurantmenu() {
  const [activeCategory, setActiveCategory] = useState('appetizers');
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const section = document.getElementById('restaurant-menu');
    if (section) {
      observer.observe(section);
    }

    return () => observer.disconnect();
  }, []);

  const categories = [
    { id: 'appetizers', label: 'Appetizers', icon: ChefHat },
    { id: 'mains', label: 'Main Courses', icon: Award },
    { id: 'desserts', label: 'Desserts', icon: Star },
  ];

  const filteredItems = menuData.filter(item => item.category === activeCategory);

  return (
    <section
      id="restaurant-menu"
      className="bg-background py-24 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="inline-flex items-center gap-2 bg-accent/10 text-accent-foreground px-4 py-2 rounded-full mb-6">
            <ChefHat className="w-4 h-4" />
            <span className="text-sm font-medium" data-editable="menu-badge">
              Curated Menu
            </span>
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
            <span data-editable="menu-title">Culinary Excellence</span>
          </h2>

          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            <span data-editable="menu-description">
              Each dish is crafted with the finest ingredients and presented with artistic
              precision. Our menu celebrates both classic techniques and innovative flavors.
            </span>
          </p>
        </div>

        {/* Menu Tabs */}
        <div
          className={`transition-all duration-1000 delay-300 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <Tabs value={activeCategory} onValueChange={setActiveCategory} className="w-full">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-3 mb-12 bg-muted/50 p-1 rounded-xl">
              {categories.map(category => {
                const IconComponent = category.icon;
                return (
                  <TabsTrigger
                    key={category.id}
                    value={category.id}
                    className="flex items-center gap-2 px-4 py-3 rounded-lg transition-all duration-300 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                  >
                    <IconComponent className="w-4 h-4" />
                    <span className="hidden sm:inline">{category.label}</span>
                    <span className="sm:hidden">{category.label.split(' ')[0]}</span>
                  </TabsTrigger>
                );
              })}
            </TabsList>

            {categories.map(category => (
              <TabsContent key={category.id} value={category.id} className="mt-0">
                <div className="grid gap-6 md:gap-8">
                  {filteredItems.map((item, index) => (
                    <Card
                      key={item.id}
                      className={`group cursor-pointer transition-all duration-500 hover:shadow-xl hover:shadow-primary/5 border-border/50 hover:border-primary/20 ${
                        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                      }`}
                      style={{ transitionDelay: `${400 + index * 100}ms` }}
                      onMouseEnter={() => setHoveredItem(item.id)}
                      onMouseLeave={() => setHoveredItem(null)}
                    >
                      <CardContent className="p-6 sm:p-8">
                        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                          <div className="flex-1 space-y-3">
                            {/* Item Header */}
                            <div className="flex items-start gap-3">
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-2">
                                  <h3 className="text-xl sm:text-2xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                                    <span data-editable={`item-name-${item.id}`}>{item.name}</span>
                                  </h3>

                                  {/* Badges */}
                                  <div className="flex items-center gap-1">
                                    {item.isSignature && (
                                      <Badge
                                        variant="secondary"
                                        className="bg-primary/10 text-primary border-primary/20"
                                      >
                                        <Award className="w-3 h-3 mr-1" />
                                        Signature
                                      </Badge>
                                    )}
                                    {item.isSpicy && (
                                      <Badge
                                        variant="secondary"
                                        className="bg-destructive/10 text-destructive border-destructive/20"
                                      >
                                        <Flame className="w-3 h-3" />
                                      </Badge>
                                    )}
                                    {item.isVegetarian && (
                                      <Badge
                                        variant="secondary"
                                        className="bg-green-500/10 text-green-600 border-green-500/20"
                                      >
                                        <Leaf className="w-3 h-3" />
                                      </Badge>
                                    )}
                                  </div>
                                </div>

                                {/* Description */}
                                <p className="text-muted-foreground leading-relaxed mb-3">
                                  <span data-editable={`item-description-${item.id}`}>
                                    {item.description}
                                  </span>
                                </p>

                                {/* Meta Info */}
                                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                  {item.prepTime && (
                                    <div className="flex items-center gap-1">
                                      <Clock className="w-4 h-4" />
                                      <span>{item.prepTime}</span>
                                    </div>
                                  )}
                                  {item.rating && (
                                    <div className="flex items-center gap-1">
                                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                      <span>{item.rating}</span>
                                    </div>
                                  )}
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Price */}
                          <div className="flex items-center justify-between sm:flex-col sm:items-end sm:justify-start gap-4">
                            <div className="text-right">
                              <div className="text-2xl sm:text-3xl font-bold text-primary">
                                <span data-editable={`item-price-${item.id}`}>${item.price}</span>
                              </div>
                            </div>

                            <Button
                              size="sm"
                              className={`transition-all duration-300 ${
                                hoveredItem === item.id
                                  ? 'bg-primary text-primary-foreground shadow-lg scale-105'
                                  : 'bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground'
                              }`}
                            >
                              Order Now
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>

        {/* Call to Action */}
        <div
          className={`text-center mt-16 transition-all duration-1000 delay-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="bg-card border border-border/50 rounded-2xl p-8 sm:p-12 max-w-2xl mx-auto">
            <h3 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
              <span data-editable="cta-title">Ready to Experience Excellence?</span>
            </h3>
            <p className="text-muted-foreground mb-8">
              <span data-editable="cta-description">
                Reserve your table today and embark on a culinary journey that will delight your
                senses.
              </span>
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 px-8"
              >
                Make Reservation
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-border hover:bg-accent hover:text-accent-foreground px-8"
              >
                View Full Menu
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
