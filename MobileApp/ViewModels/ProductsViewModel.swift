import Foundation
import SwiftData
import Observation

@Observable
class ProductsViewModel {
    var searchText = ""
    var selectedCategory = "Tất cả"
    var showAddProduct = false
    var showEditProduct = false
    var selectedProduct: Product?

    let categories = ["Tất cả", "Điện tử", "Thức ăn", "Đồ uống", "Thờitrang", "Mỹ phẩm", "Đồ gia dụng", "Khác"]

    func filteredProducts(from products: [Product]) -> [Product] {
        var result = products

        // Lọc theo danh mục
        if selectedCategory != "Tất cả" {
            result = result.filter { $0.category == selectedCategory }
        }

        // Lọc theo từ khóa tìm kiếm
        if !searchText.isEmpty {
            result = result.filter { product in
                product.name.localizedCaseInsensitiveContains(searchText) ||
                product.code.localizedCaseInsensitiveContains(searchText) ||
                (product.barcode?.localizedCaseInsensitiveContains(searchText) ?? false)
            }
        }

        return result
    }

    func deleteProduct(_ product: Product, context: ModelContext) {
        context.delete(product)
        try? context.save()
    }

    func toggleProductStatus(_ product: Product) {
        product.isActive.toggle()
        product.updatedAt = Date()
    }
}
