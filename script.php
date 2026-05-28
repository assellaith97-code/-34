<?php
require_once __DIR__ . '/db.php';

// API Endpoints:
// GET  ?action=products   GET ?action=categories
// GET  ?action=hero        GET ?action=config
// GET  ?action=stats       GET ?action=search&q=...
// GET  ?action=all
// POST ?action=order       POST ?action=save_product
// POST ?action=update_config  POST ?action=update_hero

function fetchProducts(PDO $db, ?string $cat = null, string $sort = 'default'): array {
    $sql = "SELECT p.*, c.name AS category_name
            FROM products p JOIN categories c ON p.category_id = c.id";
    $params = [];
    if ($cat && $cat !== 'all') {
        $sql .= " WHERE p.category_id = :cat";
        $params[':cat'] = $cat;
    }
    $sql .= match($sort) {
        'price-asc' => ' ORDER BY p.price ASC',
        'price-desc' => ' ORDER BY p.price DESC',
        'rating' => ' ORDER BY p.rating DESC',
        default => ' ORDER BY p.featured DESC, p.rating DESC',
    };
    $stmt = $db->prepare($sql);
    $stmt->execute($params);
    return array_map('decodeProduct', $stmt->fetchAll());
}

// Also: fetchProductById, searchProducts, fetchCategories,
// fetchHero, fetchConfig, fetchStats, fetchAll
// Write: updateConfig, updateHero, saveProduct, deleteProduct,
// saveCategory, deleteCategory, createOrder

// Router: GET -> read, POST -> write (only on direct access)