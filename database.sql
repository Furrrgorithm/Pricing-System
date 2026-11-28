-- Tiny's Cake and Dessert - MySQL / MariaDB Schema & Seed Data for XAMPP
-- Import via phpMyAdmin or allow api/db.php to auto-initialize on first request.

CREATE DATABASE IF NOT EXISTS `tinys_cake_pricing`
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE `tinys_cake_pricing`;

CREATE TABLE IF NOT EXISTS `settings` (
  `id` TINYINT UNSIGNED NOT NULL PRIMARY KEY,
  `labor_rate` DECIMAL(10, 2) NOT NULL DEFAULT 120.00,
  `default_margin` DECIMAL(6, 2) NOT NULL DEFAULT 30.00,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `ingredients` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `slug` VARCHAR(80) NOT NULL UNIQUE,
  `name` VARCHAR(120) NOT NULL,
  `price_per_unit` DECIMAL(10, 2) NOT NULL,
  `base_unit` ENUM('kg', 'L', 'pc', 'pack') NOT NULL DEFAULT 'kg',
  `cup_grams` DECIMAL(8, 2) NOT NULL DEFAULT 160.00,
  `tsp_grams` DECIMAL(8, 2) NOT NULL DEFAULT 4.50,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `recipes` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `slug` VARCHAR(80) NOT NULL UNIQUE,
  `name` VARCHAR(150) NOT NULL,
  `yield_label` VARCHAR(100) NOT NULL DEFAULT '1 batch',
  `art_key` VARCHAR(40) NOT NULL DEFAULT 'custom',
  `hours` DECIMAL(6, 2) NOT NULL DEFAULT 1.50,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `recipe_items` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `recipe_id` INT UNSIGNED NOT NULL,
  `ingredient_slug` VARCHAR(80) NOT NULL,
  `amount` DECIMAL(10, 3) NOT NULL,
  `unit` VARCHAR(20) NOT NULL,
  CONSTRAINT `fk_recipe_items_recipe`
    FOREIGN KEY (`recipe_id`) REFERENCES `recipes`(`id`)
    ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `orders` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `order_code` VARCHAR(60) NOT NULL UNIQUE,
  `date_label` VARCHAR(50) NOT NULL,
  `order_name` VARCHAR(180) NOT NULL,
  `customer_note` VARCHAR(255) NOT NULL DEFAULT '',
  `hours` DECIMAL(6, 2) NOT NULL,
  `labor_rate` DECIMAL(10, 2) NOT NULL,
  `margin_percent` DECIMAL(6, 2) NOT NULL,
  `ingredient_cost` DECIMAL(12, 2) NOT NULL,
  `labor_cost` DECIMAL(12, 2) NOT NULL,
  `base_cost` DECIMAL(12, 2) NOT NULL,
  `selling_price` DECIMAL(12, 2) NOT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `order_items` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `order_id` INT UNSIGNED NOT NULL,
  `ingredient_name` VARCHAR(120) NOT NULL,
  `qty_label` VARCHAR(60) NOT NULL,
  `unit_basis` VARCHAR(60) NOT NULL,
  `cost` DECIMAL(10, 2) NOT NULL,
  CONSTRAINT `fk_order_items_order`
    FOREIGN KEY (`order_id`) REFERENCES `orders`(`id`)
    ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Seed default owner settings
INSERT IGNORE INTO `settings` (`id`, `labor_rate`, `default_margin`)
VALUES (1, 120.00, 30.00);

-- Seed master ingredients
INSERT IGNORE INTO `ingredients` (`slug`, `name`, `price_per_unit`, `base_unit`, `cup_grams`, `tsp_grams`) VALUES
('flour', 'Flour', 65.00, 'kg', 125.00, 3.00),
('white_sugar', 'White Sugar', 85.00, 'kg', 200.00, 4.20),
('baking_soda', 'Baking Soda', 140.00, 'kg', 220.00, 4.60),
('salt', 'Salt', 35.00, 'kg', 280.00, 6.00),
('baking_powder', 'Baking Powder', 180.00, 'kg', 192.00, 4.00),
('brown_sugar', 'Brown Sugar', 80.00, 'kg', 210.00, 4.40),
('cocoa_powder', 'Cocoa Powder', 420.00, 'kg', 100.00, 2.20),
('butter', 'Butter', 380.00, 'kg', 227.00, 4.70),
('eggs', 'Eggs', 9.50, 'pc', 0.00, 0.00),
('chocolate_chips', 'Chocolate Chips', 460.00, 'kg', 175.00, 3.60),
('condensed_milk', 'Condensed Milk', 240.00, 'L', 240.00, 5.00),
('evaporated_milk', 'Evaporated Milk', 160.00, 'L', 240.00, 5.00),
('fresh_milk', 'Fresh Milk', 110.00, 'L', 240.00, 5.00),
('powdered_sugar', 'Powdered Sugar', 150.00, 'kg', 120.00, 2.50),
('vanilla', 'Vanilla Extract', 520.00, 'L', 240.00, 5.00);

-- Seed 4 signature recipes
INSERT IGNORE INTO `recipes` (`id`, `slug`, `name`, `yield_label`, `art_key`, `hours`) VALUES
(1, 'recipe-crinkles', 'Chocolate Crinkles', '24 pcs batch', 'crinkles', 1.50),
(2, 'recipe-cookies', 'Chocolate Chip Cookies', '18 pcs batch', 'cookies', 1.50),
(3, 'recipe-cupcakes', 'Customized Celebration Cupcakes', '12 pcs / 8-inch base', 'cupcakes', 3.00),
(4, 'recipe-flan', 'Classic Leche Flan', '2 llanera molds', 'flan', 1.00);

INSERT IGNORE INTO `recipe_items` (`id`, `recipe_id`, `ingredient_slug`, `amount`, `unit`) VALUES
(1, 1, 'flour', 1.000, 'cups'),
(2, 1, 'cocoa_powder', 0.500, 'cups'),
(3, 1, 'white_sugar', 1.000, 'cups'),
(4, 1, 'baking_powder', 1.000, 'tsp'),
(5, 1, 'salt', 0.250, 'tsp'),
(6, 1, 'butter', 0.250, 'cups'),
(7, 1, 'eggs', 2.000, 'pc'),
(8, 1, 'powdered_sugar', 0.500, 'cups'),

(9, 2, 'flour', 1.500, 'cups'),
(10, 2, 'baking_soda', 0.500, 'tsp'),
(11, 2, 'salt', 0.500, 'tsp'),
(12, 2, 'butter', 0.500, 'cups'),
(13, 2, 'brown_sugar', 0.750, 'cups'),
(14, 2, 'white_sugar', 0.250, 'cups'),
(15, 2, 'eggs', 1.000, 'pc'),
(16, 2, 'chocolate_chips', 1.000, 'cups'),

(17, 3, 'flour', 2.000, 'cups'),
(18, 3, 'white_sugar', 1.500, 'cups'),
(19, 3, 'baking_powder', 1.500, 'tsp'),
(20, 3, 'baking_soda', 0.500, 'tsp'),
(21, 3, 'salt', 0.500, 'tsp'),
(22, 3, 'butter', 0.500, 'cups'),
(23, 3, 'eggs', 3.000, 'pc'),
(24, 3, 'fresh_milk', 1.000, 'cups'),
(25, 3, 'vanilla', 1.000, 'tsp'),

(26, 4, 'eggs', 10.000, 'pc'),
(27, 4, 'condensed_milk', 1.500, 'cups'),
(28, 4, 'evaporated_milk', 1.500, 'cups'),
(29, 4, 'white_sugar', 0.750, 'cups'),
(30, 4, 'vanilla', 1.000, 'tsp');

-- Seed sample historical order reports matching design layout dates
INSERT IGNORE INTO `orders` (`id`, `order_code`, `date_label`, `order_name`, `customer_note`, `hours`, `labor_rate`, `margin_percent`, `ingredient_cost`, `labor_cost`, `base_cost`, `selling_price`) VALUES
(1, 'ord-2026-1227', 'December 27, 2026', 'Customized 8-inch Chocolate Celebration Cake', 'Birthday order · Brgy. Gregoria de Jesus', 3.00, 120.00, 30.00, 231.93, 360.00, 591.93, 769.51),
(2, 'ord-2026-1224', 'December 24, 2026', 'Holiday Chocolate Crinkles (2 Batches)', 'Christmas Eve family platter · 48 pcs', 2.50, 120.00, 30.00, 196.40, 300.00, 496.40, 645.32),
(3, 'ord-2026-1116', 'November 16, 2026', 'Classic Leche Flan Trio', '3 llaneras · Walk-in order', 1.50, 120.00, 30.00, 266.75, 180.00, 446.75, 580.78),
(4, 'ord-2026-1002', 'October 02, 2026', 'Assorted Cupcakes Box of 12', 'Chocolate & Vanilla swirl · Online inquiry', 3.00, 120.00, 30.00, 158.90, 360.00, 518.90, 674.57),
(5, 'ord-2026-0720', 'July 20, 2026', 'Chocolate Chip Cookies Jar', '24 pcs crisp-chewy batch', 1.50, 120.00, 30.00, 174.20, 180.00, 354.20, 460.46),
(6, 'ord-2026-0711', 'July 11, 2026', 'Minimalist Vanilla Dedication Cake', '7-inch round custom message', 2.50, 120.00, 35.00, 184.50, 300.00, 484.50, 654.08),
(7, 'ord-2026-0318', 'March 18, 2026', 'Crinkles & Cookies Combo Box', '12 Crinkles + 12 Choc Chip Cookies', 2.00, 120.00, 30.00, 192.35, 240.00, 432.35, 562.06),
(8, 'ord-2026-0309', 'March 09, 2026', 'Single-Tier Buttercream Cake', 'Early shop pricing record · GMA, Cavite', 2.00, 120.00, 30.00, 149.80, 240.00, 389.80, 506.74);

INSERT IGNORE INTO `order_items` (`id`, `order_id`, `ingredient_name`, `qty_label`, `unit_basis`, `cost`) VALUES
(1, 1, 'Flour', '2 cups', '₱65.00 / kg', 16.25),
(2, 1, 'White Sugar', '1 1/2 cups', '₱85.00 / kg', 25.50),
(3, 1, 'Cocoa Powder', '1/2 cup', '₱420.00 / kg', 21.00),
(4, 1, 'Butter', '1/2 cup', '₱380.00 / kg', 43.13),
(5, 1, 'Eggs', '4 pc', '₱9.50 / pc', 38.00),
(6, 1, 'Chocolate Chips', '1 cup', '₱460.00 / kg', 80.50),
(7, 1, 'Baking Powder & Salt', '2 tsp', 'Master list', 7.55),

(8, 2, 'Flour', '2 cups', '₱65.00 / kg', 16.25),
(9, 2, 'Cocoa Powder', '1 cup', '₱420.00 / kg', 42.00),
(10, 2, 'White Sugar', '2 cups', '₱85.00 / kg', 34.00),
(11, 2, 'Butter', '1/2 cup', '₱380.00 / kg', 43.13),
(12, 2, 'Eggs', '4 pc', '₱9.50 / pc', 38.00),
(13, 2, 'Powdered Sugar', '1 cup', '₱150.00 / kg', 23.02),

(14, 3, 'Eggs', '15 pc', '₱9.50 / pc', 142.50),
(15, 3, 'Condensed Milk', '2 cups', '₱240.00 / L', 115.20),
(16, 3, 'White Sugar', '1 cup', '₱85.00 / kg', 17.00),

(17, 4, 'Flour', '2 cups', '₱65.00 / kg', 16.25),
(18, 4, 'White Sugar', '1 1/2 cups', '₱85.00 / kg', 25.50),
(19, 4, 'Butter', '1/2 cup', '₱380.00 / kg', 43.13),
(20, 4, 'Eggs', '3 pc', '₱9.50 / pc', 28.50),
(21, 4, 'Fresh Milk', '1 cup', '₱110.00 / L', 26.40),
(22, 4, 'Baking Powder & Vanilla', '2 1/2 tsp', 'Master list', 19.12),

(23, 5, 'Flour', '2 cups', '₱65.00 / kg', 16.25),
(24, 5, 'Butter', '1/2 cup', '₱380.00 / kg', 43.13),
(25, 5, 'Brown Sugar', '1 cup', '₱80.00 / kg', 16.80),
(26, 5, 'Chocolate Chips', '1 cup', '₱460.00 / kg', 80.50),
(27, 5, 'Eggs & Baking Soda', '1 pc + 1 tsp', 'Master list', 17.52),

(28, 6, 'Flour', '1/4 kg', '₱65.00 / kg', 16.25),
(29, 6, 'White Sugar', '1/2 kg', '₱85.00 / kg', 42.50),
(30, 6, 'Butter', '1 cup', '₱380.00 / kg', 86.26),
(31, 6, 'Eggs', '4 pc', '₱9.50 / pc', 38.00),

(32, 7, 'Flour', '2 cups', '₱65.00 / kg', 16.25),
(33, 7, 'Cocoa Powder', '1/2 cup', '₱420.00 / kg', 21.00),
(34, 7, 'Chocolate Chips', '1 cup', '₱460.00 / kg', 80.50),
(35, 7, 'Butter & Eggs', '1/2 cup + 2 pc', 'Master list', 62.13),

(36, 8, 'Flour', '2 cups', '₱65.00 / kg', 16.25),
(37, 8, 'White Sugar', '1 1/2 cups', '₱85.00 / kg', 25.50),
(38, 8, 'Butter', '3/4 cup', '₱380.00 / kg', 64.70),
(39, 8, 'Eggs', '3 pc', '₱9.50 / pc', 28.50);
