# Running Tiny's Cake and Dessert on XAMPP (Apache + MySQL)

1. Copy this entire project folder into your XAMPP `htdocs` directory:
   - Windows: `C:\xampp\htdocs\tinys-cake-pricing\`
   - macOS: `/Applications/XAMPP/htdocs/tinys-cake-pricing/`
2. Open **XAMPP Control Panel** and start **Apache** and **MySQL**.
3. Database setup (choose either option):
   - **Automatic**: Open `http://localhost/tinys-cake-pricing/` in your browser—the PHP backend (`api/db.php`) will automatically create the `tinys_cake_pricing` database, tables, and seed data on first load.
   - **Manual (phpMyAdmin)**: Open `http://localhost/phpmyadmin`, click **Import**, select `database.sql`, and click **Go**.
4. If your XAMPP MySQL `root` user has a password or uses a non-default port, set `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASS` or create `api/config.local.php` returning `['host' => '127.0.0.1', 'port' => 3306, 'dbname' => 'tinys_cake_pricing', 'user' => 'root', 'pass' => 'your_password']`.
