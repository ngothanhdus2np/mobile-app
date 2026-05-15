import SwiftUI
import SwiftData

@main
struct MobileAppApp: App {
    var sharedModelContainer: ModelContainer = {
        let schema = Schema([
            Product.self,
        ])
        let modelConfiguration = ModelConfiguration(schema: schema, isStoredInMemoryOnly: false)

        do {
            return try ModelContainer(for: schema, configurations: [modelConfiguration])
        } catch {
            fatalError("Không thể tạo ModelContainer: \(error)")
        }
    }()

    var body: some Scene {
        WindowGroup {
            ProductsView()
        }
        .modelContainer(sharedModelContainer)
    }
}
