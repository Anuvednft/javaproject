-- ========================================
-- Student Management System - Sample Data
-- Uses INSERT IGNORE to prevent duplicate errors on re-runs
-- ========================================

-- Subjects
INSERT IGNORE INTO subjects (id, name, code) VALUES (1, 'Mathematics', 'MATH101');
INSERT IGNORE INTO subjects (id, name, code) VALUES (2, 'Data Structures', 'CS201');
INSERT IGNORE INTO subjects (id, name, code) VALUES (3, 'Database Management', 'CS301');
INSERT IGNORE INTO subjects (id, name, code) VALUES (4, 'Operating Systems', 'CS302');
INSERT IGNORE INTO subjects (id, name, code) VALUES (5, 'Web Technologies', 'CS401');

-- Students
INSERT IGNORE INTO students (id, name, email, phone, course, year, address, active)
VALUES (1, 'Aarav Sharma', 'aarav@example.com', '9876543210', 'B.Tech CSE', 3, 'Mumbai, Maharashtra', true);

INSERT IGNORE INTO students (id, name, email, phone, course, year, address, active)
VALUES (2, 'Priya Patel', 'priya@example.com', '8765432109', 'BCA', 2, 'Ahmedabad, Gujarat', true);

INSERT IGNORE INTO students (id, name, email, phone, course, year, address, active)
VALUES (3, 'Rohit Verma', 'rohit@example.com', '7654321098', 'B.Tech IT', 1, 'Delhi', true);

INSERT IGNORE INTO students (id, name, email, phone, course, year, address, active)
VALUES (4, 'Neha Singh', 'neha@example.com', '6543210987', 'MCA', 2, 'Bangalore, Karnataka', true);

INSERT IGNORE INTO students (id, name, email, phone, course, year, address, active)
VALUES (5, 'Arjun Mehta', 'arjun@example.com', '9988776655', 'B.Sc CS', 3, 'Pune, Maharashtra', true);
