const data = [
    // Women
    { id: 1, name: "Kurti", category: "woman", image: "https://rukminim2.flixcart.com/image/612/612/xif0q/kurta/m/p/z/s-red-paak-tabeedah-original-imahg2unghnxgdcs.jpeg?q=70", new_price: 50.0, old_price: 80.5 },
    { id: 3, name: "Saree", category: "woman", image: "https://rukminim2.flixcart.com/image/612/612/xif0q/sari/p/o/x/free-kanjivaram-sarees-kanjivaram-saree-banarasi-silk-high-original-imahhygy7rfkc4sb.jpeg?q=70", new_price: 75.0, old_price: 120.0 },
    { id: 6, name: "Dress", category: "woman", image: "https://rukminim2.flixcart.com/image/612/612/xif0q/dress/s/f/p/3xl-msku2022nb-manisukmi-fashion-original-imahd89yf4pcqpzs.jpeg?q=70", new_price: 85.0, old_price: 130.0 },
    { id: 8, name: "Leggings", category: "woman", image: "https://rukminim2.flixcart.com/image/612/612/xif0q/legging/b/f/e/m-ll-black73-go-colors-original-imah7s7mpz7qzzza.jpeg?q=70", new_price: 55.0, old_price: 100.0 },
    { id: 10, name: "Jumpsuit", category: "woman", image: "https://rukminim2.flixcart.com/image/612/612/xif0q/jumpsuit/b/c/y/3xl-ki-211-off-white-jumpsuit-ki-studio-original-imah4a2yzdnssfuw.jpeg?q=70", new_price: 88.0, old_price: 135.0 },
    { id: 12, name: "Gown", category: "woman", image: " https://rukminim2.flixcart.com/image/612/612/xif0q/gown/t/v/d/na-free-full-sleeve-semi-stitched-sunita-gown-apnisha-na-original-imah9aydfn4jntw3.jpeg?q=70", new_price: 99.0, old_price: 160.0 },
    { id: 14, name: "Top", category: "woman", image: "https://rukminim2.flixcart.com/image/612/612/xif0q/top/5/1/p/m-1-5111-honky-tonky-original-imahhhu6enf592mn.jpeg?q=70", new_price: 52.0, old_price: 85.0 },
    { id: 16, name: "Skirt", category: "woman", image: "https://rukminim2.flixcart.com/image/612/612/xif0q/skirt/y/5/o/l-1-women-skirts-nandinitraders-original-imahhqagvhcngyqr.jpeg?q=70", new_price: 73.0, old_price: 110.0 },

    // Men
    { id: 2, name: "Jeans", category: "men", image: "https://rukminim2.flixcart.com/image/612/612/xif0q/jean/c/d/e/26-mv-white-loose-02-markview-original-imahezgs5ryeq9a9.jpeg?q=70", new_price: 60.0, old_price: 90.5 },
    { id: 4, name: "Jacket", category: "men", image: "https://rukminim2.flixcart.com/image/612/612/xif0q/jacket/p/7/a/xl-1-no-heavy-upar-0-futse-peno-original-imahe3e93x6t5rzn.jpeg?q=70", new_price: 90.0, old_price: 140.0 },
    { id: 5, name: "T-Shirt", category: "men", image: "https://rukminim2.flixcart.com/image/612/612/xif0q/t-shirt/b/i/n/l-fmt377-arrowfs-skin-force-original-imahex7jcz6quq6f.jpeg?q=70t", new_price: 45.0, old_price: 70.0 },
    { id: 7, name: "Hoodie", category: "men", image: "https://rukminim2.flixcart.com/image/612/612/xif0q/sweatshirt/w/0/h/xxl-bw-hd-wanted-sweater-teal-being-wanted-original-imahbj89zfnxhzgs.jpeg?q=70", new_price: 95.0, old_price: 150.0 },
    { id: 9, name: "Shirt", category: "men", image: "https://rukminim2.flixcart.com/image/612/612/xif0q/shirt/c/o/i/l-p-stone-shirt-circle-design-black-plus91-original-imahfq6ynqxgx342.jpeg?q=70", new_price: 70.0, old_price: 110.0 },
    { id: 11, name: "Sweater", category: "men", image: "https://rukminim2.flixcart.com/image/612/612/xif0q/sweater/u/4/s/l-tmrrnfulsweaterr-plain-tripr-original-imah72ywdy2jmzs4.jpeg?q=70", new_price: 92.0, old_price: 145.0 },
    { id: 13, name: "Shorts", category: "men", image: "https://rukminim2.flixcart.com/image/612/612/xif0q/short/k/r/v/s-men-colourblock-2-in-1-sports-shorts-culish-original-imahg9ec755muabw.jpeg?q=70", new_price: 40.0, old_price: 65.0 },
    { id: 15, name: "Kurta", category: "men", image: "https://rukminim2.flixcart.com/image/612/612/xif0q/kurta/p/z/u/m-mx-em-001-wine-kurta-koshin-original-imahhq6he3ztt6ph.jpeg?q=70", new_price: 78.0, old_price: 115.0 },

    // Kids
    { id: 21, name: "Denim Shirt", category: "kid", image: "https://rukminim2.flixcart.com/image/612/612/xif0q/shirt/c/s/a/4-6-years-103-fabfarm-original-imahfz8hqmdhzmcf.jpeg?q=70", new_price: 85.0, old_price: 140.0 },
    { id: 23, name: "Cargo Pants", category: "kid", image: "https://rukminim2.flixcart.com/image/612/612/xif0q/cargo/r/v/x/5-6-years-balti-cr-0-ryzora-collection-original-imahf7kzkrhytk6p.jpeg?q=70", new_price: 88.0, old_price: 130.0 },
    { id: 25, name: "Trousers", category: "kid", image: "https://rukminim2.flixcart.com/image/612/612/xif0q/kids-apparel-combo/p/c/j/11-12-years-507-set-army-hood-wht-brn-m-ticoss-original-imahc6csshuuzhdy.jpeg?q=70", new_price: 76.0, old_price: 120.0 },
    { id: 27, name: "Tank Top", category: "kid", image: "https://rukminim2.flixcart.com/image/612/612/xif0q/kids-top/v/y/n/5-6-years-mk-kids-tnk-top-black-1p-mimmy-kids-original-imaha33aev6agvza.jpeg?q=70", new_price: 49.0, old_price: 80.0 },
    { id: 29, name: "Formal Pants", category: "kid", image: " https://rukminim2.flixcart.com/image/612/612/xif0q/trouser/l/b/v/2-3-years-uniform-pant-barkatdesigningplanet-original-imah3xvv6mymvnbu.jpeg?q=70", new_price: 98.0, old_price: 160.0 },
    { id: 31, name: "Leather Jacket", category: "kid", image: "https://rukminim2.flixcart.com/image/612/612/xif0q/jacket/w/d/z/6-7-years-1-no-leather-furr-jacket-tricycle-clothing-original-imah69eraeqvpzfs.jpeg?q=70", new_price: 150.0, old_price: 250.0 },
    { id: 33, name: "Gym Shorts", category: "kid", image: "https://rukminim2.flixcart.com/image/612/612/xif0q/kids-short/m/u/c/6-7-years-gcyc-black73-go-colors-original-imah6wh3wz3zvhhx.jpeg?q=70s", new_price: 55.0, old_price: 90.0 },
    { id: 35, name: "Casual Blazer", category: "kid", image: "https://rukminim2.flixcart.com/image/612/612/xif0q/blazer/q/j/l/6-7-years-ki-339-b01-peach-6-yk-original-imahavz5xr6uc99z.jpeg?q=70", new_price: 105.0, old_price: 170.0 },
];

export default data;
