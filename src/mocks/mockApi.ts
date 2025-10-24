import type { Role } from "@/store/auth";

type HttpMethod = "GET" | "POST" | "PATCH" | "PUT" | "DELETE";

type UserRecord = {
  id: string;
  username: string;
  password: string;
  name: string;
  roles: Role[];
  email?: string;
  phone?: string;
  status: "active" | "inactive";
};

type OwnerRecord = {
  nic: string;
  name: string;
  phone: string;
  email: string;
  status: "active" | "inactive";
};

type StationRecord = {
  id: string;
  name: string;
  type: "AC" | "DC";
  location: {
    type: "Point";
    coordinates: [number, number];
  };
  slots: Array<{ slotId: string; connectorType: string; index: number }>;
  status: "active" | "inactive";
};

type BookingStatus = "Pending" | "Approved" | "Cancelled" | "Completed";

type BookingRecord = {
  id: string;
  evOwnerNic: string;
  stationId: string;
  stationSlotId: string;
  reservationStart: string;
  reservationEnd: string;
  status: BookingStatus;
  qrToken?: string;
};

type SessionRecord = {
  id: string;
  bookingId: string;
  startedAt: string;
  endedAt?: string;
  operatorId: string;
};

type ScheduleKey = `${string}:${string}`; // stationId:date

type ScheduleRecord = {
  date: string;
  windows: Array<{
    start: string;
    end: string;
    availableSlots: string[];
  }>;
};

type MockRequest = {
  method: HttpMethod;
  path: string[];
  query: URLSearchParams;
  headers: Headers;
  json: <T>() => Promise<T>;
};

type MockHandler = (request: MockRequest, currentUser: UserRecord | null) => Promise<Response | null>;

const MOCK_BASE_URL = import.meta.env.VITE_MOCK_API_BASE ?? "http://localhost:5000/api";
const MOCK_PREFIX = new URL(MOCK_BASE_URL, window.location.origin).pathname.replace(/\/$/, "");

const users = new Map<string, UserRecord>([
  [
    "backoffice-1",
    {
      id: "backoffice-1",
      username: "admin",
      password: "admin123",
      name: "Backoffice Admin",
      roles: ["Backoffice"],
      email: "admin@evcharge.com",
      status: "active",
    },
  ],
  [
    "operator-1",
    {
      id: "operator-1",
      username: "operator",
      password: "op123",
      name: "Station Operator",
      roles: ["StationOperator"],
      email: "operator@evcharge.com",
      status: "active",
    },
  ],
  [
    "owner-1",
    {
      id: "owner-1",
      username: "owner",
      password: "owner123",
      name: "EV Owner",
      roles: ["EVOwner"],
      email: "owner@evcharge.com",
      status: "active",
    },
  ],
]);

const owners = new Map<string, OwnerRecord>([
  [
    "NIC123456789V",
    {
      nic: "NIC123456789V",
      name: "Kavishka Sashmitha",
      phone: "0711234567",
      email: "kavishka@example.com",
      status: "active",
    },
  ],
]);

const stations = new Map<string, StationRecord>([
  [
    "st_01",
    {
      id: "st_01",
      name: "Colombo Central",
      type: "AC",
      location: { type: "Point", coordinates: [79.8612, 6.9271] },
      slots: [
        { slotId: "sl_01", connectorType: "AC", index: 1 },
        { slotId: "sl_02", connectorType: "AC", index: 2 },
      ],
      status: "active",
    },
  ],
  [
    "st_02",
    {
      id: "st_02",
      name: "Galle Fort",
      type: "DC",
      location: { type: "Point", coordinates: [80.2200, 6.0329] },
      slots: [{ slotId: "sl_03", connectorType: "DC", index: 1 }],
      status: "active",
    },
  ],
]);

const bookings = new Map<string, BookingRecord>([
  [
    "bk_01",
    {
      id: "bk_01",
      evOwnerNic: "NIC123456789V",
      stationId: "st_01",
      stationSlotId: "sl_01",
      reservationStart: "2025-10-01T08:00:00+05:30",
      reservationEnd: "2025-10-01T09:00:00+05:30",
      status: "Approved",
      qrToken: "QR-BK01",
    },
  ],
  [
    "bk_02",
    {
      id: "bk_02",
      evOwnerNic: "NIC123456789V",
      stationId: "st_01",
      stationSlotId: "sl_02",
      reservationStart: "2025-10-01T10:00:00+05:30",
      reservationEnd: "2025-10-01T11:00:00+05:30",
      status: "Pending",
    },
  ],
]);

const sessions = new Map<string, SessionRecord>();
const schedules = new Map<ScheduleKey, ScheduleRecord>();
const refreshTokens = new Map<string, string>();
const userToOwnerNic = new Map<string, string>([["owner-1", "NIC123456789V"]]);

const jsonHeaders = {
  "Content-Type": "application/json",
};

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const encodeToken = (user: UserRecord) =>
  btoa(
    JSON.stringify({
      sub: user.id,
      name: user.name,
      roles: user.roles,
      exp: Math.floor(Date.now() / 1000) + 60 * 60,
    }),
  );

const decodeToken = (token: string) => {
  try {
    const payload = JSON.parse(atob(token));
    if (payload.exp && payload.exp * 1000 < Date.now()) return null;
    return payload as { sub: string };
  } catch (error) {
    console.warn("Mock API: invalid token", error);
    return null;
  }
};

const findUserByCredentials = (username: string, password: string) => {
  for (const user of users.values()) {
    if (user.username === username && user.password === password) {
      return user;
    }
  }
  return null;
};

const sanitizeUser = (user: UserRecord) => ({
  id: user.id,
  name: user.name,
  roles: user.roles,
  email: user.email,
  phone: user.phone,
  status: user.status,
  username: user.username,
});

const requireRole = (currentUser: UserRecord | null, roles: Role[]): currentUser is UserRecord => {
  if (!currentUser) return false;

  return roles.some((role) => currentUser.roles.includes(role));
};

const respond = (data: unknown, init?: ResponseInit) =>
  new Response(JSON.stringify(data), {
    status: 200,
    headers: jsonHeaders,
    ...init,
  });

const notFound = (message = "Not found") =>
  respond(
    {
      message,
    },
    { status: 404 },
  );

const unauthorized = (message = "Unauthorized") =>
  respond(
    {
      message,
    },
    { status: 401 },
  );

const forbidden = (message = "Forbidden") =>
  respond(
    {
      message,
    },
    { status: 403 },
  );

const badRequest = (message: string) =>
  respond(
    {
      message,
    },
    { status: 400 },
  );

const ok = () => respond({ success: true });

const parseScheduleKey = (stationId: string, date: string): ScheduleKey => `${stationId}:${date}`;

const listBookings = (filter?: string) => {
  const data = Array.from(bookings.values());
  if (!filter) return data;

  if (filter === "upcoming") {
    const now = Date.now();
    return data.filter((booking) => new Date(booking.reservationStart).getTime() >= now);
  }

  if (filter === "past") {
    const now = Date.now();
    return data.filter((booking) => new Date(booking.reservationEnd).getTime() < now);
  }

  return data.filter((booking) => booking.status.toLowerCase() === filter.toLowerCase());
};

const handlers: MockHandler[] = [
  async (request) => {
    if (request.method !== "POST" || request.path.join("/") !== "auth/login") return null;

    const { username, password } = await request.json<{ username: string; password: string }>();
    await delay(350);

    const user = findUserByCredentials(username, password);
    if (!user || user.status !== "active") {
      return unauthorized("Invalid credentials");
    }

    const token = encodeToken(user);
    const refresh = `refresh-${user.id}-${Date.now()}`;
    refreshTokens.set(refresh, user.id);

    return respond({
      token,
      refreshToken: refresh,
      user: sanitizeUser(user),
    });
  },
  async (request, currentUser) => {
    if (request.method !== "GET" || request.path.join("/") !== "me") return null;
    if (!currentUser) return unauthorized();

    return respond({ user: sanitizeUser(currentUser) });
  },
  async (request) => {
    if (request.method !== "POST" || request.path.join("/") !== "auth/refresh") return null;

    const { refreshToken } = await request.json<{ refreshToken: string }>();
    const userId = refreshTokens.get(refreshToken);
    if (!userId) return unauthorized("Invalid refresh token");

    const user = users.get(userId);
    if (!user || user.status !== "active") return unauthorized();

    const token = encodeToken(user);
    return respond({ token });
  },
  async (request, currentUser) => {
    if (request.path[0] !== "users") return null;
    if (!requireRole(currentUser, ["Backoffice"])) return forbidden();

    if (request.method === "GET" && request.path.length === 1) {
      const roleFilter = request.query.get("role");
      const data = Array.from(users.values())
        .filter((user) => !roleFilter || user.roles.includes(roleFilter as Role))
        .map(sanitizeUser);
      return respond({ users: data });
    }

    if (request.method === "POST" && request.path.length === 1) {
      const { username, password, roles, name, email } = await request.json<{
        username: string;
        password: string;
        roles: Role[];
        name?: string;
        email?: string;
      }>();

      if (!username || !password || !roles) return badRequest("Missing required fields");
      if (Array.from(users.values()).some((user) => user.username === username)) {
        return badRequest("Username already exists");
      }

      const id = `user_${Date.now()}`;
      const newUser: UserRecord = {
        id,
        username,
        password,
        roles,
        name: name ?? username,
        email,
        status: "active",
      };
      users.set(id, newUser);

      return respond({ user: sanitizeUser(newUser) }, { status: 201 });
    }

    if (request.path.length === 2) {
      const userId = request.path[1];
      const user = users.get(userId);
      if (!user) return notFound("User not found");

      if (request.method === "PATCH") {
        const payload = await request.json<Partial<UserRecord> & { roles?: Role[] }>();
        if (payload.roles) user.roles = payload.roles;
        if (payload.name) user.name = payload.name;
        if (payload.email) user.email = payload.email;
        if (payload.status) user.status = payload.status;
        users.set(userId, user);
        return respond({ user: sanitizeUser(user) });
      }
    }

    if (request.path.length === 3 && request.method === "POST") {
      const userId = request.path[1];
      const user = users.get(userId);
      if (!user) return notFound("User not found");
      if (request.path[2] === "deactivate") {
        user.status = "inactive";
        users.set(userId, user);
        return ok();
      }
      if (request.path[2] === "reactivate") {
        user.status = "active";
        users.set(userId, user);
        return ok();
      }
    }

    return null;
  },
  async (request, currentUser) => {
    if (request.path[0] !== "owners") return null;
    if (!currentUser) return unauthorized();

    if (request.method === "POST" && request.path.length === 1) {
      if (!requireRole(currentUser, ["Backoffice", "StationOperator", "EVOwner"])) {
        return forbidden();
      }
      const owner = await request.json<OwnerRecord>();
      if (!owner.nic) return badRequest("NIC required");
      owners.set(owner.nic, { ...owner, status: "active" });
      return respond({ owner: owners.get(owner.nic) }, { status: 201 });
    }

    if (request.path.length >= 2) {
      const nic = request.path[1];
      const owner = owners.get(nic);
      if (!owner) return notFound("Owner not found");

      if (request.method === "GET" && request.path.length === 2) {
        return respond({ owner });
      }

      if (request.method === "PATCH" && request.path.length === 2) {
        const payload = await request.json<Partial<OwnerRecord>>();
        Object.assign(owner, payload);
        owners.set(nic, owner);
        return respond({ owner });
      }

      if (request.method === "POST" && request.path.length === 3) {
        if (request.path[2] === "deactivate") {
          owner.status = "inactive";
          owners.set(nic, owner);
          return ok();
        }
        if (request.path[2] === "reactivate") {
          owner.status = "active";
          owners.set(nic, owner);
          return ok();
        }
      }

      if (request.method === "GET" && request.path.length === 3 && request.path[2] === "bookings") {
        const filter = request.query.get("filter") ?? undefined;
        const data = listBookings(filter).filter((booking) => booking.evOwnerNic === nic);
        return respond({ bookings: data });
      }
    }

    return null;
  },
  async (request, currentUser) => {
    if (request.path[0] !== "stations") return null;
    if (!currentUser) return unauthorized();

    if (request.method === "GET" && request.path.length === 1) {
      return respond({ stations: Array.from(stations.values()) });
    }

    if (request.method === "GET" && request.path[1] === "near") {
      const lat = Number(request.query.get("lat"));
      const lng = Number(request.query.get("lng"));
      const radius = Number(request.query.get("radius") ?? 5000);
      const nearby = Array.from(stations.values()).filter((station) => {
        const [stationLng, stationLat] = station.location.coordinates;
        const distance = Math.sqrt((stationLat - lat) ** 2 + (stationLng - lng) ** 2);
        return distance <= radius / 100000; // rough mock calculation
      });
      return respond({ stations: nearby });
    }

    if (request.method === "POST" && request.path.length === 1) {
      if (!requireRole(currentUser, ["Backoffice", "StationOperator"])) return forbidden();
      const payload = await request.json<Omit<StationRecord, "id" | "status"> & { id?: string }>();
      const id = payload.id ?? `st_${Date.now()}`;
      const record: StationRecord = {
        id,
        name: payload.name,
        type: payload.type,
        location: payload.location,
        slots: payload.slots ?? [],
        status: "active",
      };
      stations.set(id, record);
      return respond({ station: record }, { status: 201 });
    }

    if (request.path.length >= 2) {
      const stationId = request.path[1];
      const station = stations.get(stationId);
      if (!station) return notFound("Station not found");

      if (request.method === "PATCH" && request.path.length === 2) {
        const payload = await request.json<Partial<StationRecord>>();
        Object.assign(station, payload);
        stations.set(stationId, station);
        return respond({ station });
      }

      if (request.method === "POST" && request.path[2] === "deactivate") {
        station.status = "inactive";
        stations.set(stationId, station);
        return ok();
      }

      if (request.method === "PUT" && request.path[2] === "schedule" && request.path.length === 4) {
        const [, , , date] = request.path;
        const payload = await request.json<ScheduleRecord>();
        schedules.set(parseScheduleKey(stationId, date), payload);
        return ok();
      }
    }

    return null;
  },
  async (request, currentUser) => {
    if (request.path[0] !== "bookings") return null;
    if (!currentUser) return unauthorized();

    if (request.method === "GET" && request.path.length === 1) {
      const status = request.query.get("status") ?? undefined;
      const data = status ? listBookings(status) : Array.from(bookings.values());
      if (!requireRole(currentUser, ["Backoffice", "StationOperator"])) {
        const nic = userToOwnerNic.get(currentUser.id);
        return respond({ bookings: data.filter((booking) => nic && booking.evOwnerNic === nic) });
      }
      return respond({ bookings: data });
    }

    if (request.method === "POST" && request.path.length === 1) {
      const payload = await request.json<Omit<BookingRecord, "id" | "status"> & { status?: BookingStatus }>();
      if (!owners.has(payload.evOwnerNic)) return badRequest("Owner not found");
      if (!stations.has(payload.stationId)) return badRequest("Station not found");

      const id = `bk_${Date.now()}`;
      const record: BookingRecord = {
        id,
        evOwnerNic: payload.evOwnerNic,
        stationId: payload.stationId,
        stationSlotId: payload.stationSlotId,
        reservationStart: payload.reservationStart,
        reservationEnd: payload.reservationEnd,
        status: payload.status ?? "Pending",
      };
      bookings.set(id, record);
      return respond({ booking: record }, { status: 201 });
    }

    if (request.path.length >= 2) {
      const bookingId = request.path[1];
      const booking = bookings.get(bookingId);
      if (!booking) return notFound("Booking not found");

      if (request.method === "PATCH" && request.path.length === 2) {
        const payload = await request.json<Partial<BookingRecord>>();
        Object.assign(booking, payload);
        bookings.set(bookingId, booking);
        return respond({ booking });
      }

      if (request.method === "DELETE" && request.path.length === 2) {
        bookings.delete(bookingId);
        return ok();
      }

      if (request.method === "POST" && request.path.length === 3) {
        if (request.path[2] === "approve") {
          if (!requireRole(currentUser, ["Backoffice", "StationOperator"])) return forbidden();
          booking.status = "Approved";
          booking.qrToken = `QR-${bookingId.toUpperCase()}`;
          bookings.set(bookingId, booking);
          return respond({ booking });
        }
      }
    }

    return null;
  },
  async (request, currentUser) => {
    if (request.path.join("/") !== "qr/scan" || request.method !== "POST") return null;
    if (!requireRole(currentUser, ["StationOperator", "Backoffice"])) return forbidden();

    const { token } = await request.json<{ token: string }>();
    const booking = Array.from(bookings.values()).find((entry) => entry.qrToken === token);
    if (!booking) return notFound("QR not recognized");

    return respond({ booking });
  },
  async (request, currentUser) => {
    if (request.path[0] !== "sessions") return null;
    if (!requireRole(currentUser, ["StationOperator", "Backoffice"])) return forbidden();

    if (request.method === "POST" && request.path.length === 1) {
      const { bookingId } = await request.json<{ bookingId: string }>();
      const booking = bookings.get(bookingId);
      if (!booking) return notFound("Booking not found");
      const id = `sess_${Date.now()}`;
      const record: SessionRecord = {
        id,
        bookingId,
        startedAt: new Date().toISOString(),
        operatorId: currentUser!.id,
      };
      sessions.set(id, record);
      return respond({ session: record }, { status: 201 });
    }

    if (request.method === "POST" && request.path.length === 3 && request.path[2] === "end") {
      const sessionId = request.path[1];
      const session = sessions.get(sessionId);
      if (!session) return notFound("Session not found");
      session.endedAt = new Date().toISOString();
      sessions.set(sessionId, session);
      const booking = bookings.get(session.bookingId);
      if (booking) {
        booking.status = "Completed";
        bookings.set(booking.id, booking);
      }
      return respond({ session });
    }

    return null;
  },
];

const absoluteRegex = /^https?:/i;

const shouldHandle = (url: URL) => {
  if (url.pathname.startsWith(MOCK_PREFIX)) return true;
  const configured = new URL(MOCK_BASE_URL, window.location.origin);
  return url.origin === configured.origin && url.pathname.startsWith(configured.pathname);
};

const normalizePath = (url: URL) => {
  let path = url.pathname;
  if (path.startsWith(MOCK_PREFIX)) {
    path = path.slice(MOCK_PREFIX.length);
  } else {
    const configured = new URL(MOCK_BASE_URL, window.location.origin);
    if (path.startsWith(configured.pathname)) {
      path = path.slice(configured.pathname.length);
    }
  }
  return path.replace(/^\/+/, "");
};

const extractCurrentUser = (headers: Headers): UserRecord | null => {
  const authHeader = headers.get("authorization") ?? headers.get("Authorization");
  if (!authHeader) return null;
  const [, token] = authHeader.split(" ");
  if (!token) return null;
  const payload = decodeToken(token);
  if (!payload) return null;
  const user = users.get(payload.sub);
  if (!user || user.status !== "active") return null;
  return user;
};

let isConfigured = false;

export const setupMockApi = () => {
  if (typeof window === "undefined" || isConfigured) return;
  const originalFetch = window.fetch.bind(window);

  window.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
    const request = new Request(input instanceof Request ? input : String(input), init);
    const url = absoluteRegex.test(request.url)
      ? new URL(request.url)
      : new URL(request.url, window.location.origin);

    if (!shouldHandle(url)) {
      return originalFetch(request);
    }

    const path = normalizePath(url);
    const segments = path ? path.split("/").filter(Boolean) : [];
    const method = request.method.toUpperCase() as HttpMethod;
    const currentUser = extractCurrentUser(request.headers);
    const json = async <T,>() => {
      if (!request.bodyUsed) {
        const text = await request.text();
        return text ? (JSON.parse(text) as T) : ({} as T);
      }
      return {} as T;
    };

    let cachedBody: string | null = null;
    let parsed = false;
    const mockRequest: MockRequest = {
      method,
      path: segments,
      query: url.searchParams,
      headers: request.headers,
      json: async <T,>() => {
        if (!parsed) {
          cachedBody = await request.clone().text();
          parsed = true;
        }
        if (!cachedBody) return {} as T;
        try {
          return JSON.parse(cachedBody) as T;
        } catch {
          return {} as T;
        }
      },
    };

    for (const handler of handlers) {
      const response = await handler(mockRequest, currentUser);
      if (response) {
        return response;
      }
    }

    console.warn("Mock API: no handler for", method, `/${segments.join("/")}`);
    return respond({ message: "Mock endpoint not implemented" }, { status: 501 });
  };

  isConfigured = true;
  console.info("Mock API enabled using in-memory data store.");
};
