import Foundation
import SwiftData

@Model
final class Product {
    var name: String
    var code: String
    var barcode: String?
    var descriptionText: String?
    var costPrice: Double
    var sellPrice: Double
    var stockQuantity: Int
    var unit: String
    var category: String
    var isActive: Bool
    var createdAt: Date
    var updatedAt: Date

    init(
        name: String,
        code: String,
        barcode: String? = nil,
        descriptionText: String? = nil,
        costPrice: Double,
        sellPrice: Double,
        stockQuantity: Int = 0,
        unit: String = "cái",
        category: String = "Khác",
        isActive: Bool = true,
        createdAt: Date = Date(),
        updatedAt: Date = Date()
    ) {
        self.name = name
        self.code = code
        self.barcode = barcode
        self.descriptionText = descriptionText
        self.costPrice = costPrice
        self.sellPrice = sellPrice
        self.stockQuantity = stockQuantity
        self.unit = unit
        self.category = category
        self.isActive = isActive
        self.createdAt = createdAt
        self.updatedAt = updatedAt
    }

    var formattedSellPrice: String {
        let formatter = NumberFormatter()
        formatter.numberStyle = .currency
        formatter.currencyCode = "VND"
        formatter.maximumFractionDigits = 0
        return formatter.string(from: NSNumber(value: sellPrice)) ?? "\(Int(sellPrice))đ"
    }

    var formattedCostPrice: String {
        let formatter = NumberFormatter()
        formatter.numberStyle = .currency
        formatter.currencyCode = "VND"
        formatter.maximumFractionDigits = 0
        return formatter.string(from: NSNumber(value: costPrice)) ?? "\(Int(costPrice))đ"
    }

    static var sampleProducts: [Product] {
        [
            Product(name: "iPhone 15 Pro Max", code: "IP15PM", barcode: "8901234567890", costPrice: 28000000, sellPrice: 34990000, stockQuantity: 15, unit: "cái", category: "Điện tử"),
            Product(name: "Samsung Galaxy S24", code: "SGS24", costPrice: 18000000, sellPrice: 22990000, stockQuantity: 8, unit: "cái", category: "Điện tử"),
            Product(name: "Cà phê Trung Nguyên", code: "CFTN01", barcode: "8935024100011", costPrice: 45000, sellPrice: 65000, stockQuantity: 120, unit: "gói", category: "Đồ uống"),
            Product(name: "Nước mắm Phú Quốc", code: "NMPQ01", costPrice: 35000, sellPrice: 55000, stockQuantity: 50, unit: "chai", category: "Thức ăn"),
            Product(name: "Áo thun nam basic", code: "ATN01", costPrice: 80000, sellPrice: 150000, stockQuantity: 200, unit: "cái", category: "Thờitrang"),
            Product(name: "Kem chống nắng Anessa", code: "KCN01", costPrice: 350000, sellPrice: 520000, stockQuantity: 30, unit: "chai", category: "Mỹ phẩm"),
            Product(name: "Nồi cơm điện Sunhouse", code: "NCD01", costPrice: 450000, sellPrice: 690000, stockQuantity: 5, unit: "cái", category: "Đồ gia dụng"),
            Product(name: "Mì Hảo Hảo", code: "MHH01", barcode: "8934563138202", costPrice: 3500, sellPrice: 5000, stockQuantity: 500, unit: "gói", category: "Thức ăn"),
            Product(name: "Trà sữa Gong Cha", code: "TSGC01", costPrice: 25000, sellPrice: 45000, stockQuantity: 0, unit: "cái", category: "Đồ uống", isActive: false),
            Product(name: "Bàn phím cơ Akko", code: "BPC01", costPrice: 900000, sellPrice: 1290000, stockQuantity: 3, unit: "cái", category: "Điện tử"),
        ]
    }
}
