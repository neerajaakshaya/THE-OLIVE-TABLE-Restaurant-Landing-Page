export type MenuCategory = 'all' | 'starters' | 'main-course' | 'desserts' | 'beverages';

export interface MenuDish {
  id: string;
  name: string;
  price: number;
  description: string;
  category: Exclude<MenuCategory, 'all'>;
  categoryLabel: string;
  image: string;
  alt: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  image: string;
  alt: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  initials: string;
  role: string;
}

export interface FeatureItem {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'menu', label: 'Menu', href: '#menu' },
  { id: 'gallery', label: 'Gallery', href: '#gallery' },
  { id: 'contact', label: 'Contact', href: '#contact' },
] as const;

export const HERO_IMAGE = {
  src: 'https://lh3.googleusercontent.com/aida/ALJJyrAg9NXFCH_6CGyVszJeY4Cv4qUP23d92MYcsLZatGzPcb81S3py3htI1yu8ibBlHWoOBcrC4GyZY5RdCEKXFibYXdyHl-3xChEKeycEkGheR-Ik8LGiJq2oiRLcP78rVdMpnVKvoaG1i7XRrW0e0fMg7r72Z4KG9xJ69DGjaUIshm5lb_Y-GzGMwU9ZBYCqJcOKHGOj-I8oy29IxP6-0iv7q2VuDDXypJbCltpWU63boFAQC1KoWsBjtf3_8XI',
  alt: 'Herb-crusted sea bass plated with golden olive oil, charred artichokes, and microgreens by candlelight',
};

export const ABOUT_IMAGE = {
  src: 'https://lh3.googleusercontent.com/aida/ALJJyrAjgPOeWZUVBd81WVUbI7hwPOCrZXoFxEOpSs222olxZmge6RTt_k1m5OXse0kbU0FPBNYXL4oKXjM10W5oMASQ4Ik-2rQUAe53PJJ53leptU7VGwIsIjm0hSdkHutGXiAc8Cqnu9VVQyn-iH0NfPe_o3ZeVlU_Z3S9t6dvGPN41c5w5QwsCBh_NDLc1cFmftdz6PUHmCyUny7uNpCWU-t25QyojsL_bTgGkhNtjzvdfVTJGEXXcrzBqIit7Q',
  alt: 'Chef garnishing a Mediterranean dish with fresh herbs and olive oil in an intimate candlelit dining room',
};

export const CHEFS_SPECIAL_IMAGE = {
  src: 'https://lh3.googleusercontent.com/aida/ALJJyrC0qyqaZDOcXswC-1hW1PaArjdK6dTA0NSDPCMETwm43msBKaYvgK5V3D4V07g72aJiePyaSII8vCSEy3c4yNfONriz0lYt__Go_iaDhX1vr_Gr2exapsX9uTHVb5zwfwLiD_SeVL7Ja0cdBUcir_yo_UpZtn0UfInCjKln12ssQH6iWCrOeZWQUcagBOYuUQJT8cD3yrmdq9rcWws7CogIKXREbLpCR69o07lhMStw9U7Bnj-PR2qXmoRW',
  alt: "Signature Chef's Special plated on dark artisanal stoneware with saffron veloute and wild mushrooms",
};

export const ABOUT_HIGHLIGHTS = [
  { id: 'fresh', icon: 'eco', label: 'Fresh Ingredients' },
  { id: 'chefs', icon: 'skillet', label: 'Passionate Chefs' },
  { id: 'hospitality', icon: 'room_service', label: 'Warm Hospitality' },
] as const;

export const WHY_CHOOSE_US_FEATURES: FeatureItem[] = [
  {
    id: 'ingredients',
    icon: 'eco',
    title: 'Fresh Ingredients',
    description: 'Quality ingredients sourced carefully.',
  },
  {
    id: 'chefs',
    icon: 'restaurant_menu',
    title: 'Expert Chefs',
    description: 'Food prepared with creativity and passion.',
  },
  {
    id: 'ambience',
    icon: 'fireplace',
    title: 'Cozy Ambience',
    description: 'A comfortable and welcoming atmosphere.',
  },
  {
    id: 'service',
    icon: 'room_service',
    title: 'Exceptional Service',
    description: 'Friendly and attentive hospitality.',
  },
];

export const MENU_CATEGORIES: { id: MenuCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'starters', label: 'Starters' },
  { id: 'main-course', label: 'Main Course' },
  { id: 'desserts', label: 'Desserts' },
  { id: 'beverages', label: 'Beverages' },
];

export const MENU_DISHES: MenuDish[] = [
  {
    id: 'margherita-pizza',
    name: 'Margherita Pizza',
    price: 299,
    description:
      'Hand-stretched sourdough crust baked with San Marzano tomatoes, buffalo mozzarella, and sweet basil.',
    category: 'main-course',
    categoryLabel: 'Main Course',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDz3YEtkE_El-fSndzvKGz5HbstOAascgBchc5aRXDF_lvu57KxPrkFfXUJ1uQH8A9v7ufuCflB7MVpYALzkazsLF_vqQ1SkUtesgj4ApatolvI_QWIDEL0SxB3pi-72J_ph6PNQH78CpBfQ5mlR8PYx7HhzpkO_jjSwZHNkopJznk8gJwH2XE586q1Mcxwb2_dCuoHD-FZLNEyISEHxkolObMAlVsHXncd3osoYsOUxpKq54MLy9hrgFzu7TPyNw',
    alt: 'Wood-fired Margherita Pizza with fresh mozzarella and basil leaves',
  },
  {
    id: 'creamy-alfredo-pasta',
    name: 'Creamy Alfredo Pasta',
    price: 349,
    description:
      'Silky ribbon pasta folded into roasted garlic cream, aged parmesan, and freshly cracked Tellicherry pepper.',
    category: 'main-course',
    categoryLabel: 'Main Course',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAZQ-CzM35fuRGpXwzgasRniA2Yz2Zs5Bs5peI1hlbI_1pWLO_79NwPNaBb2TWgYoMnSbObVY8jN3Et6tCJSK8gJ2trF_aE_EHdPq36ixB8fnR-cif0K0UD39ZaovTySgCppKr8zPQ6aKKZiL9igo6OSIV0bQDcM-fOw1B9L1almoht2fbOAZfFg9q0lsm4h4rNvrsZX5TNckPRlESc1G17rm80exUhNHAXkZefHIaD3j_NcVNI08hSpTFo',
    alt: 'Creamy fettuccine Alfredo pasta topped with aged parmesan and cracked black pepper',
  },
  {
    id: 'grilled-paneer-steak',
    name: 'Grilled Paneer Steak',
    price: 329,
    description:
      'Char-grilled cottage cheese marinated in Mediterranean herbs, served with roasted baby vegetables and olive jus.',
    category: 'main-course',
    categoryLabel: 'Main Course',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDcDiISWFrWyZJKg6SJ_M74Hj83mUl7Sl-YhZ6y5ATiB_XjZQQyjkr2MAUuC81Knve6HyTripQpAtes-YN7l9QmCahPIVdI-Wv5rQZqWKizmEoXzfsXVGxhFJ9kz_rrviSgoYrSTLXc22D3e-xj9M45EAtbHHdrKvUUXh_Ymx_q81CYF__5TnJOQFiADRz3VtQ389vgvZR-k7bz2b_mqhHZ5dPiQceaIzJx4C8tQkWlnCZTXFnqVOxKx0K9-rp9MTALhRc',
    alt: 'Herb-marinated grilled paneer steak with roasted vegetables and olive herb jus',
  },
  {
    id: 'classic-veg-burger',
    name: 'Classic Veg Burger',
    price: 199,
    description:
      'Crisp garden-herb patty layered with aged cheddar, heirloom tomato, and house aioli on toasted brioche.',
    category: 'main-course',
    categoryLabel: 'Main Course',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCbVW-miQgwsHQgVHXMNueTRDP1zUH7U_TMphLhVwC4A0-ehHdLfZwqphLDU3g3IoHLLInG2QdXoeb89b8Yu4VPOnDZl9nMQ6HnCauq-quqsqNgLO7R4T-UbAvK6oXXWxmIOlW0eet3Jr_ILg6ggWHZbUF_TZrNG_d-RiYQo4qtSGa5rBKxaamVESHONOxfbXImHvNT11RTZGt27-SxIAW4r37gOFbDr9KSuU4vFZGrIuNUfSEJxy7Bh0rBe0ouERw',
    alt: 'Classic gourmet vegetarian burger on toasted brioche bun with golden fries',
  },
  {
    id: 'chocolate-lava-cake',
    name: 'Chocolate Lava Cake',
    price: 179,
    description:
      'Warm single-origin dark chocolate fondant with a molten core, paired with Madagascar vanilla gelato.',
    category: 'desserts',
    categoryLabel: 'Desserts',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrB2UzvEZYX2P-R6Lldejh7Q1tGQOFVQyRpaEXdzj6-5fIlrXUCs4MKa4_yeHt5H5Jz0VTuE5XtkcThGRxzii05E7_giIalkCs7uMb5fUpGK8YA_p8QieqC7XKTiDlFyUsVQwmhJiB0U6QMMQbDxSUdV-ofepJjsyLRTzxsgUp2mQIbJ3dmUQjn78ZAbkPNS65buldokP03OA3omu_Jbr5asip-zUJ8uLxkFnUqEsxb7NvIuBLczxwGuX3kJy3jYYOIodQ',
    alt: 'Warm dark chocolate lava cake with molten ganache and vanilla bean gelato',
  },
  {
    id: 'fresh-garden-salad',
    name: 'Fresh Garden Salad',
    price: 229,
    description:
      'Crisp baby greens, heirloom cherry tomatoes, cucumber, and Kalamata olives in cold-pressed lemon olive oil.',
    category: 'starters',
    categoryLabel: 'Starters',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBUALkHxDfLv9nvcuQyX4oLPoeUVGkIzmuFnFKJ0ekoNZUJvIU2e-rzsUTMxdemouiu5PiaSGmd4JYk7DKZd_p6zgCL8ESoVpBMHv8lzyolnPOSxBl-JMzfiCkDnTJ4EugL67RmtJcWANHLqThJkd7x5AjR8sN_gMik-WtBh-ZveAMJ5tJPUl6x8JAWTmyNBIb8nG0h0Wwzq6l-mwzZgnZN8BkT93wiz9R-oZrAezRPdL8JUQ9ATJFMmVqvry0xEIO2',
    alt: 'Fresh Mediterranean garden salad with baby greens, cherry tomatoes, and Kalamata olives',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'ananya',
    quote:
      '"Every course felt thoughtful and unhurried. The Grilled Paneer Steak and warm candlelight made our anniversary dinner unforgettable."',
    name: 'Ananya Nair',
    initials: 'AN',
    role: 'Verified Guest',
  },
  {
    id: 'rohan',
    quote:
      '"From the crisp garden salad to the molten chocolate lava cake, the flavours are remarkably fresh. Easily our favourite evening spot in town."',
    name: 'Rohan Kapoor',
    initials: 'RK',
    role: 'Verified Guest',
  },
  {
    id: 'sophia',
    quote:
      '"Attentive hospitality without ever feeling intrusive. The Creamy Alfredo Pasta and olive-grove courtyard ambience keep us coming back."',
    name: 'Sophia Menon',
    initials: 'SM',
    role: 'Verified Guest',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'plated-dishes',
    title: 'Beautifully Plated Dishes',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDKNkDJ2ec7i9tSkImM1nJ6xJX0SC7xe2ttOIDkDi3jhzi4jaeu0HK68fwpCKLMFazGWzXaanlRvyF2CrU1hZsMkw1Z6DYxtIHMegn-2cHTJ1sZcThQbvRgOQnLByVdJ_DLmNnieV-9r5e7vgST54i8i2mPbsTaup0TvRU1FoPTgWuWEE98uldWB5wYzh1L3hKDgBSIPF1VbS3f3VxWXkkH6efPcbs6sq5AvCbHy-lC6CuzCoF4rrbWcU5Fe1U',
    alt: 'Beautifully plated Mediterranean burrata and roasted heirloom tomatoes on artisanal stoneware',
  },
  {
    id: 'interior',
    title: 'Restaurant Interior',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDj3nPl5CIMj7y1JG3nSt9yeUrmkDtShLW9BP94MJZMAhbPB7o3eZSQiHqocMfdviGmw7CftNr8f5n7sfcv9IG_vI6KUSdoqwfum5MIRMtJKUXmQmM0yDFseu0j86IhWTT0XJnCm20wS62xbZW_GDk-8Cy2G-8INEYR6nEfhO9S5b_MI06v96irH_UlseN5NtzGc6MAzc0stAqfNamZgoggWkCRyCcRsYDFV9_Z6yhKtb6H9fqRe_rzFb4',
    alt: 'Upscale Mediterranean restaurant dining room with olive-green velvet banquettes and brass lighting',
  },
  {
    id: 'chefs-prep',
    title: 'Chefs Preparing Food',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDAE3jzLBmATdWjAW371JmmHNcom8o6Lm0KGvk0cbPYg8h3g5AFD5bdGrFVNDu1ggwiFUROPHzHGdpaixhFITLZQb7fuVDF-eb6HkI3N51b7G4DCSZgpmDX7DIKkD8cvwwKFfjV7uTV3EEMm4D41vveMoPnFu1cEXJMIYexd8qZSjhnlgNcqH0TK6d1d4xTzHHpvIfwqerTbhrqiBVeaalWM1FKbgLQT0ZzvrNVLsY_gciNtd606Y0La5J0',
    alt: 'Two chefs preparing dishes together at an open kitchen pass with copper cookware',
  },
  {
    id: 'dining-experiences',
    title: 'Dining Experiences',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDfPzrizYxjGdOst9J_B9w_tgFLFMQwQMF_Z4cl0nbhrn6EwBcbpAXoMOti3ddPTiXaKsLBSLDKnsokTdzRVTwYU1CEbPXGO3nXERK5vXNTXc3L92dHuLE2vLZSFl_inzZ7LIWk6BLJm8MHSlXSyfbIXlISDtRBuX49ltUc0seqRkSwrERTWw1-bk-UYejX96Ayikp0TRRiPP0BxyApUxlcwM_EZdNJfm3AZZYcHV4gXrmu24SiGt7XvayHwBCOVgBAmw',
    alt: 'Guests toasting over a candlelit Mediterranean dinner table',
  },
  {
    id: 'signature-desserts',
    title: 'Signature Desserts',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrC30vvsqo6PaZNmYnADw7FPXau2gHsYnfE685BSWF7a407Ha0ZHKPmAxjimAVNgcNFy6BcIYB2Tv951Al4ijGk4xZ4IYs1i0jmDCZNNTDgmW1M9k9Wos8sGHIuXZNuJJ3i2oX9SUt-5JV0SdaiKuCEOoukSM-kkUSGBX7EhUfyFggmDS9vRqlApqEZqp_eypRVByhytBpyp0G_U9snZerXw3c4z8W6l8jF9VVzNxGwMNVbtAfoHhsD43Da1VwvqIFRkiA',
    alt: 'Signature pistachio and saffron panna cotta garnished with rose petals and gold leaf',
  },
  {
    id: 'ambience',
    title: 'Restaurant Ambience',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBH-SYvhSbWSutsIWOlvWGdF_33kwTatgpyfbd_Astb9bKF4Ag9_EqOg4kg2LAVZpRozILfTxWwmNeWm4MEPMOhNzL0cXYAXyltVMfZAcsETG6ySoLnihyXZQWtWwCLGhqDj2St39A9ewoeWWxK1DgssDs7byFMJBrtt-AGzyqEEplsq8YgFwWQgMzDtPVbXaSk6I4rhBX0QWX7B60IbIfKeY6mK4oLGEHnXokVbSn1KGFkcZGJD2r91Q',
    alt: 'Warm evening courtyard dining ambience with potted olive trees and glowing candles',
  },
];
