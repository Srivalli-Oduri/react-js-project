import heroImg from '../assets/hero.jpg'
import aboutMainImg from '../assets/about-image.jpg'
import pizzaImg from '../assets/card-2.jpg'
import biryaniImg from '../assets/chicken.jpg'
import cakeImg from '../assets/cake2.jpg'

export const HERO_IMAGE = heroImg
export const ABOUT_MAIN_IMAGE = aboutMainImg
export const ABOUT_SMALL_IMAGE =
  'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=500&q=85'
export const OFFER_IMAGE =
  'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=85'

export const CATEGORIES = [
  { name: 'Pizza', icon: 'fa-solid fa-pizza-slice' },
  { name: 'Burger', icon: 'fa-solid fa-burger' },
  { name: 'Biryani', icon: 'fa-solid fa-bowl-food' },
  { name: 'Chinese', icon: 'fa-solid fa-utensils' },
  { name: 'Desserts', icon: 'fa-solid fa-ice-cream' },
]

export const FILTER_OPTIONS = ['All', 'Burger', 'Pizza', 'Biryani']

export const FOOD_ITEMS = [
  {
    id: 'cheese-burger',
    name: 'Cheese Burger',
    category: 'Burger',
    price: 199,
    image:
      'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=700&q=85',
    description: 'Juicy burger with fresh vegetables.',
  },
  {
    id: 'italian-pizza',
    name: 'Italian Pizza',
    category: 'Pizza',
    price: 249,
    image: pizzaImg,
    description: 'Fresh pizza with delicious toppings.',
  },
  {
    id: 'chicken-biryani',
    name: 'Chicken Biryani',
    category: 'Biryani',
    price: 229,
    image: biryaniImg,
    description: 'Spicy and flavourful biryani.',
  },
  {
    id: 'veg-noodles',
    name: 'Veg Noodles',
    category: 'Chinese',
    price: 179,
    image:
      'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=700&q=85',
    description: 'Delicious noodles with fresh vegetables.',
  },
  {
    id: 'chocolate-cake',
    name: 'Chocolate Cake',
    category: 'Desserts',
    price: 149,
    image: cakeImg,
    description: 'Rich and soft chocolate delight.',
  },
  {
    id: 'classic-burger',
    name: 'Classic Burger',
    category: 'Burger',
    price: 169,
    image:
      'https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&w=700&q=85',
    description: 'Classic taste with a crispy bite.',
  },
]

export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Rahul Sharma',
    role: 'Regular Customer',
    avatar:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&q=85',
    quote:
      '"Fast delivery and delicious food every time. CraveKart is my favourite food destination!"',
  },
  {
    id: 2,
    name: 'Priya Nair',
    role: 'Food Lover',
    avatar:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&q=85',
    quote:
      '"I love the variety of dishes available here. Everything arrives fresh and tasty. A wonderful experience!"',
  },
  {
    id: 3,
    name: 'Arjun Kumar',
    role: 'Food Enthusiast',
    avatar:
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&q=85',
    quote:
      '"Great food choices and quick delivery. Everything arrived fresh and tasty. Highly recommended!"',
  },
  {
    id: 4,
    name: 'Sneha Reddy',
    role: 'Happy Customer',
    avatar:
      'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=150&q=85',
    quote:
      '"Amazing food quality and wonderful service. I always enjoy ordering from CraveKart. Truly worth trying!"',
  },
  {
    id: 5,
    name: 'Vikram Singh',
    role: 'Food Enthusiast',
    avatar:
      'https://images.unsplash.com/photo-1504257432389-52343af06ae3?w=150&q=85',
    quote:
      '"Delicious food, affordable prices and quick delivery. CraveKart makes ordering food easy and enjoyable!"',
  },
]
