begin;
insert into public.category(name,image) values
('Audio','/images/bluetooth-speaker.png'),
('Computers','/images/graphics-card.png'),
('Phones','/images/lavender-smartphone.png'),
('Gaming','/images/gaming-controller.png'),
('Cameras','/images/camera-drone.png'),
('Accessories','/images/keyboard-and-mouse.png'),
('TV & Home','/images/smart-speaker.png')
on conflict(name) do nothing;
insert into public.products(name,price,old_price,category,image,sku,stock,"isPublished",featured,description) values
('Bluetooth Speaker', 69, 89, 'Audio', '/images/bluetooth-speaker.png', 'CL-101', 6, true, true, 'Bluetooth Speaker from the Clicon Audio collection.'),
('Camera Drone', 289, 309, 'Cameras', '/images/camera-drone.png', 'CL-102', 7, true, false, 'Camera Drone from the Clicon Cameras collection.'),
('Coral Headphones', 79, 99, 'Audio', '/images/coral-headphones.png', 'CL-103', 8, true, true, 'Coral Headphones from the Clicon Audio collection.'),
('Gaming Controller', 59, 79, 'Gaming', '/images/gaming-controller.png', 'CL-104', 9, true, true, 'Gaming Controller from the Clicon Gaming collection.'),
('Graphics Card', 459, 479, 'Computers', '/images/graphics-card.png', 'CL-105', 10, true, false, 'Graphics Card from the Clicon Computers collection.'),
('Keyboard And Mouse', 49, 69, 'Accessories', '/images/keyboard-and-mouse.png', 'CL-106', 11, true, true, 'Keyboard And Mouse from the Clicon Accessories collection.'),
('Lavender Smartphone', 649, 669, 'Phones', '/images/lavender-smartphone.png', 'CL-107', 12, true, true, 'Lavender Smartphone from the Clicon Phones collection.'),
('Mirrorless Camera', 749, 769, 'Cameras', '/images/mirrorless-camera.png', 'CL-108', 13, true, false, 'Mirrorless Camera from the Clicon Cameras collection.'),
('Power Bank', 35, 55, 'Accessories', '/images/power-bank.png', 'CL-109', 14, true, true, 'Power Bank from the Clicon Accessories collection.'),
('Pro Laptop', 899, 919, 'Computers', '/images/pro-laptop.png', 'CL-110', 15, true, true, 'Pro Laptop from the Clicon Computers collection.'),
('Smart Speaker', 99, 119, 'TV & Home', '/images/smart-speaker.png', 'CL-111', 16, true, false, 'Smart Speaker from the Clicon TV & Home collection.'),
('Smart Television', 499, 519, 'TV & Home', '/images/smart-television.png', 'CL-112', 17, true, true, 'Smart Television from the Clicon TV & Home collection.'),
('Smartwatch', 149, 169, 'Accessories', '/images/smartwatch.png', 'CL-113', 18, true, true, 'Smartwatch from the Clicon Accessories collection.'),
('Wireless Earbuds', 89, 109, 'Audio', '/images/wireless-earbuds.png', 'CL-114', 19, true, false, 'Wireless Earbuds from the Clicon Audio collection.'),
('Wireless Headphones', 129, 149, 'Audio', '/images/wireless-headphones.png', 'CL-115', 20, true, true, 'Wireless Headphones from the Clicon Audio collection.'),
('Xbox Console', 399, 419, 'Gaming', '/images/xbox-console.png', 'CL-116', 21, true, true, 'Xbox Console from the Clicon Gaming collection.')
on conflict(sku) do nothing;
commit;
