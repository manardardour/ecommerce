// app/lib/api.js

const API_URL = "https://fakestoreapi.com";

/**
 * Fetch tous les produits
 * @returns {Promise<Array>} Liste des produits
 */
export async function getAllProducts() {
  try {
    const res = await fetch(`${API_URL}/products`, {
      next: {
        revalidate: 3600 // ISR : 1 heure
      }
    });

    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }

    const products = await res.json();
    return products;
  } catch (error) {
    console.error("Erreur fetch products:", error);
    throw new Error("Impossible de récupérer les produits");
  }
}

/**
 * Fetch un produit par ID
 * @param {number} id - ID du produit
 * @returns {Promise<Object>} Produit
 */
export async function getProductById(id) {
  try {
    const res = await fetch(`${API_URL}/products/${id}`, {
      next: {
        revalidate: 60 // ISR : 1 minute
      }
    });

    if (!res.ok) {
      throw new Error(`Produit ${id} non trouvé`);
    }

    const data = await res.json();
    return data;
  } catch (error) {
    console.error(`Erreur fetch product ${id}:`, error);
    throw null;
  }
}

/**
 * Fetch toutes les catégories
 * @returns {Promise<Array<string>>} Catégories
 */
export async function getCategories() {
  try {
    const res = await fetch(`${API_URL}/products/categories`, {
      next: {
        revalidate: 86400 // ISR : 24 heures
      }
    });

    if (!res.ok) {
      throw new Error("Erreur catégories");
    }

    return res.json();
  } catch (error) {
    console.error("Erreur fetch categories:", error);
    return [];
  }
}

/**
 * Fetch produits par catégorie
 * @param {string} category - Nom de la catégorie
 * @returns {Promise<Array>} Produits de la catégorie
 */
export async function getProductsByCategory(category) {
  try {
    const res = await fetch(
      `${API_URL}/products/category/${category}`,
      {
        next: {
          revalidate: 3600 // ISR : 1 heure
        }
      }
    );

    if (!res.ok) {
      throw new Error(`Catégorie ${category} non trouvée`);
    }

    return res.json();
  } catch (error) {
    console.error(`Erreur fetch category ${category}:`, error);
    throw error;
  }
}
