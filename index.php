<?php
require_once __DIR__ . '/api/script.php';

$db = dbConnect();
$config     = fetchConfig($db);
$categories = fetchCategories($db);
$products   = fetchProducts($db);
?>
<!DOCTYPE html>
<html lang="ru">
<body>
  <h1><?= $config['storeName'] ?></h1>
  
  <?php foreach ($categories as $cat): ?>
    <div><?= $cat['icon'] ?> <?= $cat['name'] ?></div>
  <?php endforeach; ?>

  <?php foreach ($products as $product): ?>
    <div class="product">
      <span><?= $product['image'] ?></span>
      <h3><?= $product['name'] ?></h3>
      <p><?= $product['price'] ?> <?= $config['currency'] ?></p>
      <?php foreach ($product['specs'] as $spec): ?>
        <span><?= $spec ?></span>
      <?php endforeach; ?>
    </div>
  <?php endforeach; ?>
</body>
</html>