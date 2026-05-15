import SwiftUI
import SwiftData

struct ProductsView: View {
    @Environment(\.modelContext) private var modelContext
    @Query private var products: [Product]
    @State private var viewModel = ProductsViewModel()

    private let navyColor = Color(red: 0.102, green: 0.153, blue: 0.267)

    var body: some View {
        NavigationStack {
            VStack(spacing: 0) {
                categoryScroll
                productList
            }
            .background(Color(.systemGroupedBackground))
            .navigationTitle("Sản phẩm")
            .searchable(text: $viewModel.searchText, placement: .navigationBarDrawer(displayMode: .always))
            .toolbar {
                ToolbarItem(placement: .topBarTrailing) {
                    Button {
                        viewModel.showAddProduct = true
                    } label: {
                        Image(systemName: "plus")
                            .foregroundStyle(navyColor)
                    }
                }
            }
            .sheet(isPresented: $viewModel.showAddProduct) {
                AddProductSheet { product in
                    modelContext.insert(product)
                    try? modelContext.save()
                    viewModel.showAddProduct = false
                }
            }
            .sheet(isPresented: $viewModel.showEditProduct) {
                if let product = viewModel.selectedProduct {
                    EditProductSheet(product: product) {
                        viewModel.showEditProduct = false
                    }
                }
            }
        }
    }

    private var categoryScroll: some View {
        ScrollView(.horizontal, showsIndicators: false) {
            HStack(spacing: 8) {
                ForEach(viewModel.categories, id: \.self) { category in
                    Button {
                        withAnimation {
                            viewModel.selectedCategory = category
                        }
                    } label: {
                        Text(category)
                            .font(.subheadline.weight(viewModel.selectedCategory == category ? .semibold : .regular))
                            .foregroundStyle(viewModel.selectedCategory == category ? .white : .primary)
                            .padding(.horizontal, 16)
                            .padding(.vertical, 8)
                            .background(viewModel.selectedCategory == category ? navyColor : Color(.secondarySystemGroupedBackground))
                            .clipShape(.capsule)
                    }
                    .buttonStyle(.plain)
                }
            }
            .padding(.horizontal)
            .padding(.vertical, 8)
        }
    }

    private var productList: some View {
        List {
            ForEach(viewModel.filteredProducts(from: products)) { product in
                ProductRow(product: product)
                    .swipeActions(edge: .trailing) {
                        Button(role: .destructive) {
                            viewModel.deleteProduct(product, context: modelContext)
                        } label: {
                            Label("Xóa", systemImage: "trash")
                        }

                        Button {
                            viewModel.selectedProduct = product
                            viewModel.showEditProduct = true
                        } label: {
                            Label("Sửa", systemImage: "pencil")
                        }
                        .tint(.indigo)
                    }
                    .swipeActions(edge: .leading) {
                        Button {
                            viewModel.toggleProductStatus(product)
                        } label: {
                            Label(product.isActive ? "Ẩn" : "Hiện", systemImage: product.isActive ? "eye.slash" : "eye")
                        }
                        .tint(product.isActive ? .orange : .green)
                    }
            }
        }
        .listStyle(.plain)
    }
}

struct ProductRow: View {
    let product: Product

    private let navyColor = Color(red: 0.102, green: 0.153, blue: 0.267)

    var body: some View {
        HStack(spacing: 12) {
            ZStack {
                RoundedRectangle(cornerRadius: 10)
                    .fill(navyColor.opacity(0.1))
                    .frame(width: 50, height: 50)
                Image(systemName: "cube.box.fill")
                    .font(.title3)
                    .foregroundStyle(navyColor)
            }

            VStack(alignment: .leading, spacing: 4) {
                Text(product.name)
                    .font(.subheadline.bold())
                HStack(spacing: 8) {
                    Text(product.code)
                        .font(.caption)
                        .foregroundStyle(.secondary)
                    Text("•")
                        .font(.caption)
                        .foregroundStyle(.secondary)
                    Text(product.category)
                        .font(.caption)
                        .foregroundStyle(.secondary)
                }
            }

            Spacer()

            VStack(alignment: .trailing, spacing: 4) {
                Text(product.formattedSellPrice)
                    .font(.subheadline.bold())
                    .foregroundStyle(navyColor)
                HStack(spacing: 4) {
                    Circle()
                        .fill(stockColor)
                        .frame(width: 6, height: 6)
                    Text("\(product.stockQuantity) \(product.unit)")
                        .font(.caption)
                        .foregroundStyle(.secondary)
                }
            }
        }
        .padding(.vertical, 4)
        .opacity(product.isActive ? 1 : 0.5)
    }

    private var stockColor: Color {
        if product.stockQuantity == 0 { return .red }
        if product.stockQuantity < 10 { return .orange }
        return .green
    }
}

struct AddProductSheet: View {
    let onSave: (Product) -> Void
    @Environment(\.dismiss) private var dismiss

    @State private var name = ""
    @State private var code = ""
    @State private var barcode = ""
    @State private var costPrice = ""
    @State private var sellPrice = ""
    @State private var stock = ""
    @State private var unit = "cái"
    @State private var category = "Khác"
    @State private var descriptionText = ""

    private let categories = ["Điện tử", "Thức ăn", "Đồ uống", "Thờitrang", "Mỹ phẩm", "Đồ gia dụng", "Khác"]
    private let units = ["cái", "kg", "lít", "hộp", "chai", "gói", "thùng"]
    private let navyColor = Color(red: 0.102, green: 0.153, blue: 0.267)

    var body: some View {
        NavigationStack {
            Form {
                Section("Thông tin cơ bản") {
                    TextField("Tên sản phẩm *", text: $name)
                    TextField("Mã sản phẩm *", text: $code)
                    TextField("Barcode", text: $barcode)
                }

                Section("Giá") {
                    TextField("Giá vốn", text: $costPrice)
                        .keyboardType(.decimalPad)
                    TextField("Giá bán *", text: $sellPrice)
                        .keyboardType(.decimalPad)
                }

                Section("Tồn kho") {
                    TextField("Số lượng", text: $stock)
                        .keyboardType(.numberPad)
                    Picker("Đơn vị", selection: $unit) {
                        ForEach(units, id: \.self) { Text($0) }
                    }
                }

                Section("Phân loại") {
                    Picker("Danh mục", selection: $category) {
                        ForEach(categories, id: \.self) { Text($0) }
                    }
                }

                Section("Mô tả") {
                    TextField("Mô tả sản phẩm...", text: $descriptionText, axis: .vertical)
                        .lineLimit(3)
                }
            }
            .navigationTitle("Thêm sản phẩm")
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .topBarLeading) {
                    Button("Hủy") { dismiss() }
                }
                ToolbarItem(placement: .topBarTrailing) {
                    Button("Lưu") {
                        guard let cost = Double(costPrice.replacingOccurrences(of: ",", with: ".")),
                              let sell = Double(sellPrice.replacingOccurrences(of: ",", with: ".")),
                              !name.isEmpty, !code.isEmpty else { return }
                        let product = Product(
                            name: name,
                            code: code,
                            barcode: barcode.isEmpty ? nil : barcode,
                            descriptionText: descriptionText.isEmpty ? nil : descriptionText,
                            costPrice: cost,
                            sellPrice: sell,
                            stockQuantity: Int(stock) ?? 0,
                            unit: unit,
                            category: category
                        )
                        onSave(product)
                    }
                    .disabled(name.isEmpty || code.isEmpty || sellPrice.isEmpty)
                }
            }
        }
    }
}

struct EditProductSheet: View {
    let product: Product
    let onDone: () -> Void
    @Environment(\.dismiss) private var dismiss

    @State private var name: String
    @State private var code: String
    @State private var costPrice: String
    @State private var sellPrice: String
    @State private var stock: String
    @State private var unit: String
    @State private var category: String
    @State private var isActive: Bool

    private let categories = ["Điện tử", "Thức ăn", "Đồ uống", "Thờitrang", "Mỹ phẩm", "Đồ gia dụng", "Khác"]
    private let units = ["cái", "kg", "lít", "hộp", "chai", "gói", "thùng"]

    init(product: Product, onDone: @escaping () -> Void) {
        self.product = product
        self.onDone = onDone
        _name = State(initialValue: product.name)
        _code = State(initialValue: product.code)
        _costPrice = State(initialValue: String(product.costPrice))
        _sellPrice = State(initialValue: String(product.sellPrice))
        _stock = State(initialValue: String(product.stockQuantity))
        _unit = State(initialValue: product.unit)
        _category = State(initialValue: product.category)
        _isActive = State(initialValue: product.isActive)
    }

    var body: some View {
        NavigationStack {
            Form {
                Section("Thông tin") {
                    TextField("Tên sản phẩm", text: $name)
                    TextField("Mã sản phẩm", text: $code)
                }

                Section("Giá") {
                    TextField("Giá vốn", text: $costPrice)
                        .keyboardType(.decimalPad)
                    TextField("Giá bán", text: $sellPrice)
                        .keyboardType(.decimalPad)
                }

                Section("Tồn kho") {
                    TextField("Số lượng", text: $stock)
                        .keyboardType(.numberPad)
                    Picker("Đơn vị", selection: $unit) {
                        ForEach(units, id: \.self) { Text($0) }
                    }
                }

                Section("Phân loại") {
                    Picker("Danh mục", selection: $category) {
                        ForEach(categories, id: \.self) { Text($0) }
                    }
                }

                Section("Trạng thái") {
                    Toggle("Đang bán", isOn: $isActive)
                }
            }
            .navigationTitle("Sửa sản phẩm")
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .topBarLeading) {
                    Button("Hủy") { dismiss() }
                }
                ToolbarItem(placement: .topBarTrailing) {
                    Button("Lưu") {
                        product.name = name
                        product.code = code
                        product.costPrice = Double(costPrice) ?? product.costPrice
                        product.sellPrice = Double(sellPrice) ?? product.sellPrice
                        product.stockQuantity = Int(stock) ?? product.stockQuantity
                        product.unit = unit
                        product.category = category
                        product.isActive = isActive
                        product.updatedAt = Date()
                        onDone()
                        dismiss()
                    }
                }
            }
        }
    }
}

// MARK: - Preview
#Preview("Danh sách sản phẩm") {
    let config = ModelConfiguration(isStoredInMemoryOnly: true)
    let container = try! ModelContainer(for: Product.self, configurations: config)

    // Thêm dữ liệu mẫu
    for product in Product.sampleProducts {
        container.mainContext.insert(product)
    }

    return ProductsView()
        .modelContainer(container)
}

#Preview("Hàng sản phẩm") {
    let config = ModelConfiguration(isStoredInMemoryOnly: true)
    let container = try! ModelContainer(for: Product.self, configurations: config)

    let sampleProduct = Product(
        name: "iPhone 15 Pro Max",
        code: "IP15PM",
        barcode: "8901234567890",
        costPrice: 28000000,
        sellPrice: 34990000,
        stockQuantity: 15,
        unit: "cái",
        category: "Điện tử"
    )

    return List {
        ProductRow(product: sampleProduct)
    }
    .modelContainer(container)
}

#Preview("Thêm sản phẩm") {
    AddProductSheet { _ in }
}
