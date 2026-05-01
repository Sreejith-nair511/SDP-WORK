export type PatternCategory = 'creational' | 'structural' | 'behavioral';

export interface VivaQuestion {
  question: string;
  answer: string;
  keyword: string;
}

export interface Pattern {
  id: string;
  name: string;
  category: PatternCategory;
  tagline: string;
  realWorldExample: string;
  concept: string;
  conceptDiagram: string;
  motivation: string;
  realWorldMapping: {
    title: string;
    description: string;
    visualization: string;
  }[];
  codeExample: {
    clean: string;
    explained: string;
  };
  comparison: {
    without: string;
    with: string;
    improvements: string[];
  };
  vivaQuestions: VivaQuestion[];
}

export const PATTERNS: Record<string, Pattern> = {
  singleton: {
    id: 'singleton',
    name: 'Singleton',
    category: 'creational',
    tagline: 'Ensure a class has only one instance',
    realWorldExample: 'Database Connection',
    concept:
      'The Singleton pattern restricts the instantiation of a class to a single object. This is useful when exactly one object of a class is needed to coordinate actions across the system. It ensures controlled access to the sole instance and provides a global point of access.',
    conceptDiagram: 'singleton-diagram',
    motivation:
      'In many systems, certain resources should exist in a single, controlled instance. Creating multiple instances can lead to inconsistencies, wasted resources, and conflicts.',
    realWorldMapping: [
      {
        title: 'Database Connection',
        description:
          'A database connection should be unique and shared across the entire application to avoid multiple connection overhead.',
        visualization: 'db-connection',
      },
      {
        title: 'Logger Instance',
        description:
          'A centralized logger ensures all logs go to the same destination with consistent formatting.',
        visualization: 'logger-instance',
      },
      {
        title: 'Configuration Manager',
        description:
          'Application config loaded once and accessed globally prevents redundant I/O.',
        visualization: 'config-manager',
      },
    ],
    codeExample: {
      clean: `public class DatabaseConnection {
  private static DatabaseConnection instance;

  private DatabaseConnection() {
    // Private constructor
  }

  public static synchronized DatabaseConnection getInstance() {
    if (instance == null) {
      instance = new DatabaseConnection();
    }
    return instance;
  }

  public void connect() {
    System.out.println("Connected to database");
  }
}`,
      explained: `// Private constructor prevents direct instantiation
private DatabaseConnection() { }

// Static instance stored privately
private static DatabaseConnection instance;

// Synchronized method ensures thread-safe instantiation
public static synchronized DatabaseConnection getInstance() {
  // Lazy initialization: create only when needed
  if (instance == null) {
    instance = new DatabaseConnection();
  }
  return instance;
}

// Usage:
DatabaseConnection db = DatabaseConnection.getInstance();
db.connect();`,
    },
    comparison: {
      without: `// Without Singleton: Multiple instances created
DatabaseConnection db1 = new DatabaseConnection();
DatabaseConnection db2 = new DatabaseConnection();
// db1 and db2 are DIFFERENT objects
// Wastes resources, inconsistent state`,
      with: `// With Singleton: Only one instance
DatabaseConnection db1 = DatabaseConnection.getInstance();
DatabaseConnection db2 = DatabaseConnection.getInstance();
// db1 and db2 are the SAME object
// Efficient, consistent, controlled`,
      improvements: [
        'Memory Efficiency: Single instance reduces overhead',
        'Global Access Point: Easy to access from anywhere',
        'Lazy Initialization: Created only when first needed',
        'Thread Safety: Synchronized access prevents conflicts',
      ],
    },
    vivaQuestions: [
      {
        question: 'What is Singleton pattern?',
        answer:
          'A creational design pattern that restricts a class to have only one instance and provides a global point of access to it.',
        keyword: 'single instance, global access',
      },
      {
        question: 'Why use synchronized in Singleton?',
        answer:
          'To ensure thread safety. Multiple threads might try to create the instance simultaneously, synchronized prevents race conditions.',
        keyword: 'thread safety, race condition',
      },
      {
        question: 'What is lazy initialization?',
        answer:
          'The instance is created only when getInstance() is first called, not when the class is loaded. Saves resources if never used.',
        keyword: 'lazy loading, on-demand',
      },
      {
        question: 'What is a drawback of Singleton?',
        answer:
          'Hides dependencies (hard to see what a class needs), makes testing difficult, can mask design problems.',
        keyword: 'hidden dependencies, testing difficulty',
      },
      {
        question: 'When NOT to use Singleton?',
        answer:
          'When you need multiple instances for scalability, or when the single instance becomes a bottleneck.',
        keyword: 'scalability, bottleneck',
      },
    ],
  },
  'abstract-factory': {
    id: 'abstract-factory',
    name: 'Abstract Factory',
    category: 'creational',
    tagline: 'Create families of related objects',
    realWorldExample: 'UI Themes',
    concept:
      'The Abstract Factory pattern provides an interface for creating families of related or dependent objects without specifying their concrete classes. Use this pattern when your system needs to work with multiple families of products and you want to ensure that only products from the same family are used together.',
    conceptDiagram: 'abstract-factory-diagram',
    motivation:
      'When an application needs to create objects from different families (e.g., Light Theme components, Dark Theme components), hard-coding concrete classes makes the system inflexible. Abstract Factory decouples product creation from client code.',
    realWorldMapping: [
      {
        title: 'UI Theme Factory',
        description:
          'Different themes (Light, Dark, HighContrast) create consistent families of buttons, inputs, and panels.',
        visualization: 'theme-factory',
      },
      {
        title: 'Database Drivers',
        description:
          'Different databases (MySQL, PostgreSQL) provide families of connection and query objects.',
        visualization: 'db-factory',
      },
      {
        title: 'Operating System Components',
        description:
          'Windows and Mac factories create appropriate buttons, dialogs, and menus for each OS.',
        visualization: 'os-factory',
      },
    ],
    codeExample: {
      clean: `interface UIComponentFactory {
  createButton(): Button;
  createInput(): Input;
}

class LightThemeFactory implements UIComponentFactory {
  public createButton() {
    return new LightButton();
  }
  public createInput() {
    return new LightInput();
  }
}

class DarkThemeFactory implements UIComponentFactory {
  public createButton() {
    return new DarkButton();
  }
  public createInput() {
    return new DarkInput();
  }
}`,
      explained: `// Define interface for creating families of products
interface UIComponentFactory {
  createButton(): Button;
  createInput(): Input;
}

// Light theme: creates light-themed family
class LightThemeFactory implements UIComponentFactory {
  public createButton() {
    return new LightButton(); // Light button
  }
  public createInput() {
    return new LightInput();  // Light input
  }
}

// Dark theme: creates dark-themed family
class DarkThemeFactory implements UIComponentFactory {
  public createButton() {
    return new DarkButton();  // Dark button
  }
  public createInput() {
    return new DarkInput();   // Dark input
  }
}

// Usage ensures consistent families
UIComponentFactory factory = isDarkMode 
  ? new DarkThemeFactory() 
  : new LightThemeFactory();

Button btn = factory.createButton();  // Correct theme
Input input = factory.createInput();  // Correct theme`,
    },
    comparison: {
      without: `// Without factory: Mix & match inconsistent families
Button btn = new DarkButton();      // Dark
Input input = new LightInput();     // Light - MISMATCH!
// Results in visual inconsistency and bugs`,
      with: `// With factory: Families stay consistent
UIComponentFactory factory = new DarkThemeFactory();
Button btn = factory.createButton();   // Dark
Input input = factory.createInput();   // Dark - CONSISTENT!
// Change theme: just swap factory instance`,
      improvements: [
        'Consistency: Products from same family always used together',
        'Flexibility: Easy to add new product families (new theme)',
        'Decoupling: Client doesn\'t know concrete class names',
        'Maintainability: All related products in one factory',
      ],
    },
    vivaQuestions: [
      {
        question: 'Difference between Factory and Abstract Factory?',
        answer:
          'Factory creates single products. Abstract Factory creates families of related products ensuring consistency.',
        keyword: 'families, consistency, related products',
      },
      {
        question: 'When to use Abstract Factory?',
        answer:
          'When system must work with multiple families of products independently, or when you want to ensure only compatible products are used together.',
        keyword: 'multiple families, compatibility',
      },
      {
        question: 'What is a "family" of objects?',
        answer:
          'Related objects that work well together. Example: Light button + light input = light family.',
        keyword: 'related, compatible, cohesive',
      },
      {
        question: 'How does it ensure consistency?',
        answer:
          'All products in a family come from the same factory, so if one is updated, all stay in sync.',
        keyword: 'single source of truth, synchronization',
      },
      {
        question: 'Real-world problem it solves?',
        answer:
          'Prevents visual inconsistency and bugs from mixing incompatible UI themes, database drivers, or OS components.',
        keyword: 'incompatibility, consistency bugs',
      },
    ],
  },
  adapter: {
    id: 'adapter',
    name: 'Adapter',
    category: 'structural',
    tagline: 'Convert interface to another clients expect',
    realWorldExample: 'Power Adapter',
    concept:
      'The Adapter pattern (also called Wrapper) converts the interface of a class into another interface clients expect. It lets classes work together that couldn\'t otherwise because of incompatible interfaces. Adapter acts as a translator between two incompatible systems.',
    conceptDiagram: 'adapter-diagram',
    motivation:
      'Often, you need to use a class that has an incompatible interface. Rather than modifying the original class (which you might not own), create an adapter that wraps it and converts its interface to what clients expect.',
    realWorldMapping: [
      {
        title: 'Electrical Adapter',
        description:
          'US plug (2 prongs) to EU outlet (2 round holes). Adapter converts incompatible connectors.',
        visualization: 'electrical-adapter',
      },
      {
        title: 'Payment Gateway',
        description:
          'Your code expects PaymentProcessor interface, but you have StripeAPI. Adapter makes Stripe look like PaymentProcessor.',
        visualization: 'payment-adapter',
      },
      {
        title: 'Data Format Converter',
        description:
          'Convert JSON from API to XML format your legacy system expects.',
        visualization: 'format-adapter',
      },
    ],
    codeExample: {
      clean: `interface PaymentProcessor {
  processPayment(amount: double): boolean;
}

class StripeAPI {
  public void charge(amount: double, cardToken: String) {
    // Stripe's method signature
  }
}

class StripeAdapter implements PaymentProcessor {
  private StripeAPI stripe;

  public StripeAdapter(StripeAPI stripe) {
    this.stripe = stripe;
  }

  public boolean processPayment(double amount) {
    stripe.charge(amount, getToken());
    return true;
  }
}`,
      explained: `// Target interface: what client expects
interface PaymentProcessor {
  processPayment(amount: double): boolean;
}

// Incompatible class: Stripe's own API
class StripeAPI {
  public void charge(amount: double, cardToken: String) {
    // Different method name and parameters!
  }
}

// Adapter: bridges the gap
class StripeAdapter implements PaymentProcessor {
  private StripeAPI stripe;

  public StripeAdapter(StripeAPI stripe) {
    this.stripe = stripe;  // Wrap incompatible class
  }

  // Adapt target interface to incompatible class
  public boolean processPayment(double amount) {
    stripe.charge(amount, getToken());  // Call Stripe's method
    return true;
  }
}

// Usage: client never knows about StripeAPI
PaymentProcessor processor = new StripeAdapter(new StripeAPI());
processor.processPayment(99.99);  // Works seamlessly!`,
    },
    comparison: {
      without: `// Without adapter: Must change client code for each payment processor
if (useStripe) {
  stripe.charge(amount, token);
} else if (usePayPal) {
  paypal.send(amount, email);
} // More providers = more if-else!`,
      with: `// With adapter: Client code never changes
PaymentProcessor processor = createAdapter(paymentProvider);
processor.processPayment(amount);  // Works with any provider!`,
      improvements: [
        'Decoupling: Client doesn\'t depend on specific implementations',
        'Reusability: Different adapters can be swapped without changing client',
        'Flexibility: Add new providers by just writing new adapter',
        'Cleaner Code: No if-else chains for different integrations',
      ],
    },
    vivaQuestions: [
      {
        question: 'What does Adapter pattern do?',
        answer:
          'Converts the interface of an incompatible class into an interface clients expect, acting as a translator between them.',
        keyword: 'interface conversion, translator, incompatible',
      },
      {
        question: 'When do you need Adapter?',
        answer:
          'When you want to use an existing class with an incompatible interface without modifying it.',
        keyword: 'incompatible interface, existing class',
      },
      {
        question: 'Adapter vs Decorator - difference?',
        answer:
          'Adapter changes interface; Decorator adds functionality. Adapter works with incompatible classes; Decorator enhances compatible objects.',
        keyword: 'interface change, enhancement',
      },
      {
        question: 'What is class adapter vs object adapter?',
        answer:
          'Class adapter uses inheritance; object adapter uses composition (wrapping). Object adapter is more flexible.',
        keyword: 'inheritance, composition, wrapper',
      },
      {
        question: 'Real-world example?',
        answer:
          'Electrical outlet adapter, payment gateway wrappers, data format converters (JSON to XML).',
        keyword: 'conversion, bridging, translation',
      },
    ],
  },
  composite: {
    id: 'composite',
    name: 'Composite',
    category: 'structural',
    tagline: 'Compose objects into tree structures',
    realWorldExample: 'File System',
    concept:
      'The Composite pattern composes objects into tree structures to represent part-whole hierarchies. It lets clients treat individual objects and compositions of objects uniformly. This pattern is useful when you need to represent hierarchies where both individual and composite objects should be treated the same way.',
    conceptDiagram: 'composite-diagram',
    motivation:
      'Many real-world structures are hierarchical: file systems (files and folders), organizational charts (employees and departments), UI components (buttons and panels). Composite lets you work with these structures without caring whether you\'re dealing with a leaf or a branch.',
    realWorldMapping: [
      {
        title: 'File System',
        description:
          'Files (leaves) and Folders (composites) in a hierarchical tree. Delete folder = delete all contents.',
        visualization: 'file-system',
      },
      {
        title: 'UI Components',
        description:
          'Individual buttons (leaves) and container panels (composites) arranged hierarchically.',
        visualization: 'ui-components',
      },
      {
        title: 'Organization Chart',
        description:
          'Employees (leaves) and departments (composites). Salary calculation works on both.',
        visualization: 'org-chart',
      },
    ],
    codeExample: {
      clean: `abstract class FileSystemComponent {
  abstract void delete();
  abstract int getSize();
}

class File extends FileSystemComponent {
  private int size;

  public void delete() {
    System.out.println("Deleting file: " + size + "KB");
  }

  public int getSize() {
    return size;
  }
}

class Folder extends FileSystemComponent {
  private List<FileSystemComponent> components = new ArrayList<>();

  public void add(FileSystemComponent component) {
    components.add(component);
  }

  public void delete() {
    for (FileSystemComponent c : components) {
      c.delete();  // Recursive deletion
    }
  }

  public int getSize() {
    int total = 0;
    for (FileSystemComponent c : components) {
      total += c.getSize();  // Recursive size
    }
    return total;
  }
}`,
      explained: `// Common interface for both leaf and composite
abstract class FileSystemComponent {
  abstract void delete();
  abstract int getSize();
}

// Leaf: represents individual file
class File extends FileSystemComponent {
  private int size;

  public void delete() {
    // Simple: just delete this file
    System.out.println("Deleting file: " + size + "KB");
  }

  public int getSize() {
    // Simple: return own size
    return size;
  }
}

// Composite: represents folder containing files/folders
class Folder extends FileSystemComponent {
  private List<FileSystemComponent> components = new ArrayList<>();

  public void add(FileSystemComponent component) {
    components.add(component);  // Can add files OR folders
  }

  public void delete() {
    // Composite: recursively delete all children
    for (FileSystemComponent c : components) {
      c.delete();  // Works for both File and Folder!
    }
  }

  public int getSize() {
    // Composite: sum all children
    int total = 0;
    for (FileSystemComponent c : components) {
      total += c.getSize();  // Recursive calculation
    }
    return total;
  }
}

// Usage: treat files and folders the same
Folder root = new Folder();
root.add(new File(50));        // Add individual file
Folder subFolder = new Folder();
subFolder.add(new File(30));
root.add(subFolder);           // Add folder containing files

root.delete();                 // Deletes everything recursively
int totalSize = root.getSize(); // Calculates total size`,
    },
    comparison: {
      without: `// Without Composite: Different code for files vs folders
void deleteItem(File file) {
  // Delete file
}

void deleteFolder(Folder folder) {
  for (File f : folder.getFiles()) deleteItem(f);
  for (Folder sub : folder.getFolders()) deleteFolder(sub);
  // Separate methods, complex recursion handling
}`,
      with: `// With Composite: Unified handling
void delete(FileSystemComponent component) {
  component.delete();  // Works for both File and Folder!
  // Simple, clean, recursive
}`,
      improvements: [
        'Uniformity: Single interface for leaves and composites',
        'Simplicity: Clients don\'t know about tree structure',
        'Recursion: Naturally handles hierarchies',
        'Flexibility: Easy to add new node types',
      ],
    },
    vivaQuestions: [
      {
        question: 'What is Composite pattern?',
        answer:
          'Pattern that composes objects into tree structures to represent part-whole hierarchies, letting clients treat individuals and compositions uniformly.',
        keyword: 'tree structure, hierarchy, uniform treatment',
      },
      {
        question: 'What is the key principle?',
        answer:
          'Both leaf and composite nodes implement the same interface, so clients can call methods on either without knowing the difference.',
        keyword: 'common interface, polymorphism',
      },
      {
        question: 'What is a "leaf" and "composite"?',
        answer:
          'Leaf: node with no children (e.g., File). Composite: node that can contain other nodes (e.g., Folder).',
        keyword: 'leaf node, branch node',
      },
      {
        question: 'How does recursion work?',
        answer:
          'Composite\'s delete() calls delete() on each child. If child is another Composite, process repeats. If child is Leaf, operation completes.',
        keyword: 'recursive definition, tree traversal',
      },
      {
        question: 'When NOT to use Composite?',
        answer:
          'When objects don\'t form a natural hierarchy, or when leaf and composite behavior differs significantly.',
        keyword: 'natural hierarchy, behavior similarity',
      },
    ],
  },
  observer: {
    id: 'observer',
    name: 'Observer',
    category: 'behavioral',
    tagline: 'Notify multiple objects of state changes',
    realWorldExample: 'Stock Market Updates',
    concept:
      'The Observer pattern defines a one-to-many dependency between objects so that when one object changes state, all its dependents are notified automatically. It promotes loose coupling by ensuring that instead of classes calling each other directly, they can communicate through a common interface.',
    conceptDiagram: 'observer-diagram',
    motivation:
      'When an object\'s state changes, many other objects might need to know about it. Hard-coding these relationships makes the system rigid and tightly coupled. Observer allows dynamic subscription to state changes.',
    realWorldMapping: [
      {
        title: 'Stock Market Updates',
        description:
          'Stock (Subject) notifies all subscribers when price changes. Investors don\'t need to constantly check.',
        visualization: 'stock-observer',
      },
      {
        title: 'Event Listeners',
        description:
          'Button (Subject) notifies all listeners when clicked. Multiple handlers can react without coupling.',
        visualization: 'event-listener',
      },
      {
        title: 'Social Media Notifications',
        description:
          'User publishes post (Subject) → followers (Observers) receive notifications automatically.',
        visualization: 'social-observer',
      },
    ],
    codeExample: {
      clean: `interface Observer {
  void update(String message);
}

class StockPrice {
  private List<Observer> observers = new ArrayList<>();

  public void subscribe(Observer observer) {
    observers.add(observer);
  }

  public void unsubscribe(Observer observer) {
    observers.remove(observer);
  }

  public void setPrice(double newPrice) {
    notifyObservers("Price changed to: " + newPrice);
  }

  private void notifyObservers(String message) {
    for (Observer obs : observers) {
      obs.update(message);
    }
  }
}

class Investor implements Observer {
  public void update(String message) {
    System.out.println("Investor received: " + message);
  }
}`,
      explained: `// Define Observer contract
interface Observer {
  void update(String message);  // Called when subject changes
}

// Subject: maintains list of observers
class StockPrice {
  private List<Observer> observers = new ArrayList<>();

  // Let observers register interest
  public void subscribe(Observer observer) {
    observers.add(observer);
  }

  // Let observers cancel subscription
  public void unsubscribe(Observer observer) {
    observers.remove(observer);
  }

  // When price changes, notify all observers
  public void setPrice(double newPrice) {
    notifyObservers("Price changed to: " + newPrice);
  }

  // Notify all subscribed observers
  private void notifyObservers(String message) {
    for (Observer obs : observers) {
      obs.update(message);  // Each observer gets notified
    }
  }
}

// Concrete Observer: reacts to updates
class Investor implements Observer {
  public void update(String message) {
    System.out.println("Investor received: " + message);
  }
}

// Usage
StockPrice apple = new StockPrice();
apple.subscribe(new Investor());  // Register observer
apple.subscribe(new Investor());  // Can register multiple
apple.setPrice(150.00);           // All investors notified`,
    },
    comparison: {
      without: `// Without Observer: Tight coupling
class StockPrice {
  private Investor investor1, investor2, investor3;

  public void setPrice(double newPrice) {
    investor1.update("Price: " + newPrice);  // Direct calls
    investor2.update("Price: " + newPrice);  // Hard-coded
    investor3.update("Price: " + newPrice);  // Inflexible
    // Adding new investor? Must modify StockPrice!
  }
}`,
      with: `// With Observer: Loose coupling
class StockPrice {
  private List<Observer> observers = new ArrayList<>();

  public void setPrice(double newPrice) {
    for (Observer obs : observers) {
      obs.update("Price: " + newPrice);  // Generic notification
    }
    // Add new observer? Just subscribe()! No code changes!
  }
}`,
      improvements: [
        'Loose Coupling: Subject and observers don\'t directly reference each other',
        'Dynamic Subscription: Observers can subscribe/unsubscribe at runtime',
        'Scalability: Add unlimited observers without changing subject',
        'Flexibility: Observers can do anything with the notification',
      ],
    },
    vivaQuestions: [
      {
        question: 'What is Observer pattern?',
        answer:
          'Behavioral pattern defining one-to-many dependency where subject notifies all observers of state changes automatically.',
        keyword: 'notification, state change, dependency',
      },
      {
        question: 'What is "loose coupling"?',
        answer:
          'Subject and observers are independent. Subject doesn\'t know who observers are, only that they implement Observer interface.',
        keyword: 'independence, abstraction, interface',
      },
      {
        question: 'How does it prevent tight coupling?',
        answer:
          'Instead of subject having direct references to each observer, it has a list of Observer interface implementations.',
        keyword: 'interface, abstraction, indirect reference',
      },
      {
        question: 'When NOT to use Observer?',
        answer:
          'When number of observers is unknown at design time, or when notification overhead becomes significant.',
        keyword: 'performance, simplicity',
      },
      {
        question: 'Observer vs Pub-Sub - difference?',
        answer:
          'Observer: direct relationship. Pub-Sub: intermediate message broker. Pub-Sub is more decoupled.',
        keyword: 'decoupling, intermediary, event bus',
      },
    ],
  },
  iterator: {
    id: 'iterator',
    name: 'Iterator',
    category: 'behavioral',
    tagline: 'Access elements sequentially without knowing structure',
    realWorldExample: 'Database Cursor',
    concept:
      'The Iterator pattern provides a way to access the elements of a collection sequentially without exposing its underlying representation. It lets you iterate over different collection types using the same interface, and separates the traversal logic from the collection structure.',
    conceptDiagram: 'iterator-diagram',
    motivation:
      'Collections (arrays, lists, trees, graphs) have different structures, but you often want to iterate over them the same way. Iterator provides a uniform interface for traversal regardless of the collection type.',
    realWorldMapping: [
      {
        title: 'Database Cursor',
        description:
          'Iterate through query results without knowing if they\'re in memory or fetched from disk.',
        visualization: 'db-cursor',
      },
      {
        title: 'File System Traversal',
        description:
          'Walk through nested folder structures with next() and hasNext() regardless of depth.',
        visualization: 'file-traversal',
      },
      {
        title: 'Java Collections',
        description:
          'List, Set, Map all support Iterator - same interface, different underlying structures.',
        visualization: 'collections-iterator',
      },
    ],
    codeExample: {
      clean: `interface Iterator {
  boolean hasNext();
  Object next();
}

class ListIterator implements Iterator {
  private List<String> list;
  private int index = 0;

  public ListIterator(List<String> list) {
    this.list = list;
  }

  public boolean hasNext() {
    return index < list.size();
  }

  public Object next() {
    return list.get(index++);
  }
}

// Usage
Iterator iterator = new ListIterator(names);
while (iterator.hasNext()) {
  System.out.println(iterator.next());
}`,
      explained: `// Define Iterator contract
interface Iterator {
  boolean hasNext();   // Check if more elements exist
  Object next();       // Get next element and advance
}

// Concrete Iterator for List
class ListIterator implements Iterator {
  private List<String> list;
  private int index = 0;  // Current position

  public ListIterator(List<String> list) {
    this.list = list;
  }

  // Check if there are more elements
  public boolean hasNext() {
    return index < list.size();
  }

  // Get current element and move to next
  public Object next() {
    return list.get(index++);  // Return and increment
  }
}

// Could also have TreeIterator, MapIterator, etc.
// All follow same Iterator interface!

// Usage: same code works for any iterator
Iterator iterator = new ListIterator(names);
while (iterator.hasNext()) {
  String name = (String) iterator.next();
  System.out.println(name);
}

// Change to different collection? Just swap iterator type!
Iterator treeIter = new TreeIterator(tree);
while (treeIter.hasNext()) {
  // Same traversal code!
}`,
    },
    comparison: {
      without: `// Without Iterator: Expose collection internals
List<String> list = getNames();
for (int i = 0; i < list.size(); i++) {
  String name = list.get(i);
}

// Unordered collection? Different iteration:
Set<String> set = getNames();
for (String name : set) {
  // Different syntax!
}

// Tree? Must know tree structure:
TreeNode root = getTree();
traverseTree(root);  // Special method needed`,
      with: `// With Iterator: Single interface
Iterator iterator = collection.createIterator();
while (iterator.hasNext()) {
  String name = (String) iterator.next();
  // Same code works for ANY collection type!
}`,
      improvements: [
        'Abstraction: Encapsulates collection structure details',
        'Uniformity: Same interface for all collection types',
        'Flexibility: Add new collection types without changing traversal code',
        'Separation of Concerns: Traversal logic separate from collection',
      ],
    },
    vivaQuestions: [
      {
        question: 'What is Iterator pattern?',
        answer:
          'Provides sequential access to collection elements without exposing underlying representation.',
        keyword: 'sequential access, abstraction, encapsulation',
      },
      {
        question: 'Key methods of Iterator?',
        answer:
          'hasNext() checks if more elements exist. next() returns current element and advances position.',
        keyword: 'hasNext, next, state',
      },
      {
        question: 'How does it abstract collection structure?',
        answer:
          'Iterator hides whether collection is array, linked list, tree, or graph. Client uses same interface.',
        keyword: 'hiding implementation, common interface',
      },
      {
        question: 'What if we remove during iteration?',
        answer:
          'Most implementations throw ConcurrentModificationException. Use iterator.remove() instead.',
        keyword: 'concurrent modification, safe removal',
      },
      {
        question: 'Iterator vs for-each loop - when to use?',
        answer:
          'For-each uses iterator internally. Use iterator when you need remove(), or custom traversal order.',
        keyword: 'syntactic sugar, control, filtering',
      },
    ],
  },
  mvc: {
    id: 'mvc',
    name: 'MVC',
    category: 'behavioral',
    tagline: 'Separate presentation from business logic',
    realWorldExample: 'Web Application',
    concept:
      'Model-View-Controller (MVC) is an architectural pattern that separates an application into three interconnected components: Model (data and logic), View (presentation), and Controller (input handling). This separation enables modularity, reusability, and easier maintenance.',
    conceptDiagram: 'mvc-diagram',
    motivation:
      'Complex applications need clear separation of concerns. Mixing data logic, presentation, and user input handling creates unmaintainable code. MVC allows independent development and testing of each component.',
    realWorldMapping: [
      {
        title: 'Web Application',
        description:
          'Model: database. View: HTML/CSS. Controller: backend request handling.',
        visualization: 'web-mvc',
      },
      {
        title: 'Desktop Application',
        description:
          'Model: business objects. View: GUI windows. Controller: event handlers.',
        visualization: 'desktop-mvc',
      },
      {
        title: 'Mobile App',
        description:
          'Model: API data. View: screens. Controller: logic and navigation.',
        visualization: 'mobile-mvc',
      },
    ],
    codeExample: {
      clean: `// Model: data and business logic
class User {
  private String name;
  private String email;

  public void save() {
    // Save to database
  }

  public void validate() {
    // Validation logic
  }
}

// View: presentation
class UserView {
  public void displayUser(String name, String email) {
    System.out.println("Name: " + name);
    System.out.println("Email: " + email);
  }
}

// Controller: handles input and coordinates
class UserController {
  private User model;
  private UserView view;

  public UserController(User model, UserView view) {
    this.model = model;
    this.view = view;
  }

  public void updateUser(String name, String email) {
    model.setName(name);
    model.setEmail(email);
    model.validate();
    model.save();
    view.displayUser(name, email);
  }
}`,
      explained: `// MODEL: Represents data and contains business logic
class User {
  private String name;
  private String email;

  // Business logic for persistence
  public void save() {
    // Save to database
    Database.insert(this);
  }

  // Business logic for validation
  public void validate() {
    if (email.isEmpty()) throw new Exception("Invalid email");
  }

  public String getName() { return name; }
  public String getEmail() { return email; }
}

// VIEW: Responsible for displaying data to user
class UserView {
  public void displayUser(String name, String email) {
    System.out.println("=== User Profile ===");
    System.out.println("Name: " + name);
    System.out.println("Email: " + email);
  }

  public void displayError(String message) {
    System.out.println("Error: " + message);
  }
}

// CONTROLLER: Handles user input and coordinates Model & View
class UserController {
  private User model;          // Reference to data
  private UserView view;       // Reference to presentation

  public UserController(User model, UserView view) {
    this.model = model;
    this.view = view;
  }

  // Handle user action
  public void updateUser(String name, String email) {
    model.setName(name);
    model.setEmail(email);
    
    // Use model's business logic
    model.validate();
    model.save();
    
    // Update view with new data
    view.displayUser(name, email);
  }
}

// Usage: Controller orchestrates everything
User user = new User();
UserView view = new UserView();
UserController controller = new UserController(user, view);
controller.updateUser("John", "john@example.com");`,
    },
    comparison: {
      without: `// Without MVC: Everything mixed together
class UserForm {
  void onSaveButtonClick() {
    String name = inputName.getText();
    String email = inputEmail.getText();
    
    // Validation logic HERE
    if (email.isEmpty()) return;
    
    // Business logic HERE
    Database.insert(name, email);
    
    // UI update HERE
    outputLabel.setText("Saved!");
  }
}`,
      with: `// With MVC: Clear separation
// Model: only data and logic
model.validate();
model.save();

// View: only display
view.displayUser(name, email);

// Controller: orchestration
controller.updateUser(name, email);
// Easy to test each part independently`,
      improvements: [
        'Separation of Concerns: Each component has single responsibility',
        'Reusability: Model can be used by different views',
        'Testability: Test business logic without GUI',
        'Maintainability: Changes in one layer don\'t affect others',
      ],
    },
    vivaQuestions: [
      {
        question: 'What does MVC stand for?',
        answer:
          'Model-View-Controller. Model manages data, View displays it, Controller handles input and logic flow.',
        keyword: 'separation of concerns, three layers',
      },
      {
        question: 'What goes in Model?',
        answer:
          'Data and business logic: database operations, validation, calculations, state management.',
        keyword: 'data, logic, rules',
      },
      {
        question: 'What goes in View?',
        answer:
          'Only presentation: rendering UI, displaying data. No business logic or direct database access.',
        keyword: 'display, UI, presentation',
      },
      {
        question: 'What goes in Controller?',
        answer:
          'Input handling and coordination: receives user input, calls model logic, updates view.',
        keyword: 'input, orchestration, coordination',
      },
      {
        question: 'Why separate concerns?',
        answer:
          'Easier testing (test model without UI), reuse (same model for web and mobile), and maintenance (change UI without touching logic).',
        keyword: 'modularity, testing, reusability',
      },
    ],
  },
};

export const CATEGORIES = [
  { id: 'creational', name: 'Creational', description: 'Object creation' },
  { id: 'structural', name: 'Structural', description: 'Object composition' },
  { id: 'behavioral', name: 'Behavioral', description: 'Object interaction' },
] as const;
