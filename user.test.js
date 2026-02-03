const {
  validateUsername,
  upperCase,
  priceOfProduct,
  getVipUsers,
  addRole,
  getPosts
} = require('./script.js');

global.fetch = jest.fn();

afterEach(() => {
  fetch.mockClear();
});

describe("Tests for script.js", () => {
//validateUsername
  describe("Tests for validateUsername", () => {

    test("should return true for valid username", () => {
      expect(validateUsername("Anna")).toBe(true);
    });

    test("should return false for username shorter than 3 characters", () => {
      expect(validateUsername("d")).toBe(false);
    });

    test("should return false for empty username", () => {
      expect(validateUsername("")).toBe(false);
    });

    test("should return false for username longer than 15 characters", () => {
      expect(validateUsername("Asdfghjklzmxssdsdsds")).toBe(false);
    });

    test("should return false for username with only spaces", () => {
      expect(validateUsername("   ")).toBe(false);
    });
  });
    
//upperCase
  describe("Tests for upperCase", () => {

    test("should convert lowercase letter to uppercase", () => {
      expect(upperCase("a")).toBe("A");
    });

    test("should return error message if value is not a string", () => {
      expect(upperCase(123)).toBe("Not a string");
    });
  });

  //priceOfProduct
  describe("Tests for priceOfProduct", () => {

    test("should return false if price is a string", () => {
      expect(priceOfProduct("123")).toBe(false);
    });

    test("should return number greater than 0 for valid price", () => {
      expect(priceOfProduct(12)).toBeGreaterThan(0);
    });

    test("should return false for NaN", () => {
      expect(priceOfProduct(NaN)).toBe(false);
    });
  });

  // getVipUsers 
  describe("Tests for getVipUsers", () => {

    test("should return only users with isVip true", () => {
      const users = [
        { name: "Ann", isVip: true },
        { name: "Katya", isVip: true },
        { name: "Alex", isVip: false }
      ];
      const result = getVipUsers(users);
      expect(result).toHaveLength(2);
      expect(result).toEqual([
        { name: "Ann", isVip: true },
        { name: "Katya", isVip: true }
      ]);
    });

    test("should return empty array if no vip users found", () => {
      const users = [{ name: "Alex", isVip: false }];
      expect(getVipUsers(users)).toEqual([]);
    });

    test("should return empty array if input is not an array", () => {
      expect(getVipUsers(null)).toEqual([]);
      expect(getVipUsers("not an array")).toEqual([]);
    });
  });

  // addRole 
  describe("Tests for addRole", () => {

    test("should add a new role and not duplicate existing ones", () => {
      const roles = ["user", "editor"];
      const newRoles = addRole(roles, "admin");
      const sameRoles = addRole(roles, "user");
      expect(newRoles).toContain("admin");
      expect(newRoles).toHaveLength(3);
      expect(sameRoles).toEqual(["user", "editor"]);
      expect(roles).toEqual(["user", "editor"]);
    });
  });

  // getPosts
  describe("Tests for getPosts", () => {

    test("should fetch posts successfully", async () => {
      const mockPosts = [{ id: 1, title: "Text" }];
      fetch.mockResolvedValue({
        ok: true,
        json: async () => mockPosts,
      });
      const data = await getPosts();
      expect(data).toEqual(mockPosts);
      expect(fetch).toHaveBeenCalledTimes(1);
      expect(fetch).toHaveBeenCalledWith(
        "https://jsonplaceholder.typicode.com/posts"
      );
    });

    test("should return Error if response is not ok", async () => {
      fetch.mockResolvedValue({ ok: false });
      const data = await getPosts();
      expect(data).toBe("Error");
    });

    test("should return Network Error on fetch failure", async () => {
      fetch.mockRejectedValue(new Error("No internet"));
      const data = await getPosts();
      expect(data).toBe("Network Error");
    });
  });
});
