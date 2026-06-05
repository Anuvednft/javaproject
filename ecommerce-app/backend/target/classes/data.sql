-- ========================================
-- E-Commerce Sample Data
-- ========================================

-- Admin User (password: admin123)
-- BCrypt of "admin123"
INSERT INTO users (name, email, password, role)
VALUES ('Admin User', 'admin@shop.com', '$2a$10$8K1p/a0dR6xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx', 'ROLE_ADMIN');

-- Regular User (password: user123)
-- BCrypt of "user123"
INSERT INTO users (name, email, password, role)
VALUES ('John Doe', 'john@example.com', '$2a$10$8K1p/a0dR6xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx', 'ROLE_USER');

-- Categories
INSERT INTO categories (name, description) VALUES ('Electronics', 'Gadgets and electronic devices');
INSERT INTO categories (name, description) VALUES ('Clothing', 'Apparel and fashion accessories');
INSERT INTO categories (name, description) VALUES ('Books', 'Books and educational material');
INSERT INTO categories (name, description) VALUES ('Home & Kitchen', 'Home appliances and kitchenware');
INSERT INTO categories (name, description) VALUES ('Sports', 'Sports and fitness equipment');

-- Products
INSERT INTO products (name, description, price, stock_quantity, image_url, category_id, active)
VALUES ('MacBook Pro 14"', 'Apple MacBook Pro with M3 chip, 16GB RAM, 512GB SSD', 1999.99, 25,
        'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400', 1, true);

INSERT INTO products (name, description, price, stock_quantity, image_url, category_id, active)
VALUES ('Sony WH-1000XM5', 'Industry-leading noise cancelling wireless headphones', 349.99, 50,
        'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400', 1, true);

INSERT INTO products (name, description, price, stock_quantity, image_url, category_id, active)
VALUES ('iPhone 15 Pro', 'Apple iPhone 15 Pro with A17 Pro chip and titanium design', 999.99, 40,
        'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400', 1, true);

INSERT INTO products (name, description, price, stock_quantity, image_url, category_id, active)
VALUES ('Samsung 4K Smart TV', '65-inch 4K OLED Smart TV with HDR support', 1299.99, 15,
        'https://images.unsplash.com/photo-1593359677879-a4bb92f4e8e2?w=400', 1, true);

INSERT INTO products (name, description, price, stock_quantity, image_url, category_id, active)
VALUES ('Premium Cotton T-Shirt', 'Soft breathable 100% cotton t-shirt available in multiple colors', 29.99, 200,
        'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400', 2, true);

INSERT INTO products (name, description, price, stock_quantity, image_url, category_id, active)
VALUES ('Slim Fit Jeans', 'Classic slim fit denim jeans with stretch fabric', 59.99, 150,
        'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400', 2, true);

INSERT INTO products (name, description, price, stock_quantity, image_url, category_id, active)
VALUES ('Running Jacket', 'Lightweight waterproof jacket perfect for running', 89.99, 80,
        'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400', 2, true);

INSERT INTO products (name, description, price, stock_quantity, image_url, category_id, active)
VALUES ('Clean Code by Robert Martin', 'A handbook of agile software craftsmanship', 34.99, 100,
        'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400', 3, true);

INSERT INTO products (name, description, price, stock_quantity, image_url, category_id, active)
VALUES ('Spring Boot in Action', 'Building Spring Boot applications step by step', 44.99, 75,
        'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400', 3, true);

INSERT INTO products (name, description, price, stock_quantity, image_url, category_id, active)
VALUES ('Nonstick Cookware Set', '10-piece premium nonstick cookware set', 149.99, 35,
        'https://images.unsplash.com/photo-1584990347449-a2f6fb1e6e91?w=400', 4, true);

INSERT INTO products (name, description, price, stock_quantity, image_url, category_id, active)
VALUES ('Yoga Mat Premium', 'Eco-friendly non-slip yoga mat with alignment lines', 49.99, 120,
        'https://images.unsplash.com/photo-1601925228048-f5a7f78eff24?w=400', 5, true);

INSERT INTO products (name, description, price, stock_quantity, image_url, category_id, active)
VALUES ('Adjustable Dumbbells', 'Space-saving adjustable dumbbells 5-50 lbs', 299.99, 30,
        'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400', 5, true);
