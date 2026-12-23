CREATE DATABASE IF NOT EXISTS elite_fire_club;
USE elite_fire_club;
CREATE TABLE players(id INT AUTO_INCREMENT PRIMARY KEY,name VARCHAR(100),uid VARCHAR(15) UNIQUE,ign VARCHAR(60),mobile VARCHAR(15) UNIQUE,email VARCHAR(120) UNIQUE,password VARCHAR(255),team VARCHAR(80),mode VARCHAR(20),status ENUM('pending','approved','rejected') DEFAULT 'pending',payment ENUM('unpaid','paid') DEFAULT 'unpaid',created TIMESTAMP DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE admins(id INT AUTO_INCREMENT PRIMARY KEY,admin_id VARCHAR(40) UNIQUE,password VARCHAR(255));
CREATE TABLE tournaments(id INT AUTO_INCREMENT PRIMARY KEY,name VARCHAR(120),mode VARCHAR(20),entry_fee INT,prize_pool INT,max_teams INT,match_date DATE,match_time TIME,room_id VARCHAR(40),room_pass VARCHAR(40),status VARCHAR(20) DEFAULT 'open');
-- Create admin: run in PHP: password_hash('YourStrongPass', PASSWORD_DEFAULT) and insert into admins.