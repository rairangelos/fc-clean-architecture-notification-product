import NotificationError from "../../@shared/notification/notification.error";
import Product from "./product";

describe("Product unit tests", () => {
  it("should throw error when id is empty", () => {
    expect(() => {
      new Product("", "Product 1", 100);
    }).toThrowError("product: Id is required");
  });

  it("should throw error when name is empty", () => {
    expect(() => {
      new Product("123", "", 100);
    }).toThrowError("product: Name is required");
  });

  it("should throw error when price is less than zero", () => {
    expect(() => {
      new Product("123", "Name", -1);
    }).toThrowError("product: Price must be greater than zero");
  });

  it("should report name and price errors at the same time", () => {
    let thrown: NotificationError | undefined;
    try {
      new Product("123", "", -1);
    } catch (error) {
      thrown = error as NotificationError;
    }

    expect(thrown).toBeInstanceOf(NotificationError);
    expect(thrown!.errors).toHaveLength(2);
    expect(thrown!.errors).toEqual(
      expect.arrayContaining([
        { context: "product", message: "Name is required" },
        { context: "product", message: "Price must be greater than zero" },
      ])
    );
    expect(thrown!.message).toBe(
      "product: Name is required,product: Price must be greater than zero"
    );
  });

  it("should report all three errors when id, name and price are invalid", () => {
    expect(() => {
      new Product("", "", -1);
    }).toThrowError(
      "product: Id is required,product: Name is required,product: Price must be greater than zero"
    );
  });

  it("should keep both errors in the notification after validation", () => {
    const product = new Product("123", "Product 1", 100);
    (product as any)._name = "";
    (product as any)._price = -10;

    expect(product.validate()).toBe(false);
    expect(product.notification.hasErrors()).toBe(true);
    expect(product.notification.getErrors()).toHaveLength(2);
    expect(product.notification.messages("product")).toBe(
      "product: Name is required,product: Price must be greater than zero,"
    );
  });

  it("should have no errors in the notification when product is valid", () => {
    const product = new Product("123", "Product 1", 100);
    expect(product.validate()).toBe(true);
    expect(product.notification.hasErrors()).toBe(false);
    expect(product.notification.getErrors()).toEqual([]);
  });

  it("should accept price equal to zero", () => {
    const product = new Product("123", "Free product", 0);
    expect(product.price).toBe(0);
  });

  it("should change name", () => {
    const product = new Product("123", "Product 1", 100);
    product.changeName("Product 2");
    expect(product.name).toBe("Product 2");
  });

  it("should throw error when changing name to empty", () => {
    const product = new Product("123", "Product 1", 100);
    expect(() => product.changeName("")).toThrowError(
      "product: Name is required"
    );
  });

  it("should change price", () => {
    const product = new Product("123", "Product 1", 100);
    product.changePrice(150);
    expect(product.price).toBe(150);
  });

  it("should throw error when changing price to a negative value", () => {
    const product = new Product("123", "Product 1", 100);
    expect(() => product.changePrice(-5)).toThrowError(
      "product: Price must be greater than zero"
    );
  });
});
