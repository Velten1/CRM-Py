import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
} from "react";
import { createInitialState, STORAGE_KEY } from "../data/initialData.js";

function nextNumericId(items, prefix = "") {
  const nums = items
    .map((x) => String(x.id).replace(/^\D+/, ""))
    .map((s) => parseInt(s, 10))
    .filter(Number.isFinite);
  const max = nums.length ? Math.max(...nums) : 0;
  return prefix ? `${prefix}${max + 1}` : String(max + 1);
}

function reducer(state, action) {
  switch (action.type) {
    case "HYDRATE":
      return action.payload ?? state;
    case "ADD_CLIENT": {
      const id = nextNumericId(state.clients);
      const row = { ...action.payload, id, createdAt: Date.now() };
      const act = {
        id: nextNumericId(state.activities, "a"),
        type: "client",
        message: `Cliente ${row.fullName} cadastrado`,
        at: Date.now(),
        meta: { clientId: id },
      };
      return {
        ...state,
        clients: [row, ...state.clients],
        activities: [act, ...state.activities].slice(0, 80),
      };
    }
    case "UPDATE_CLIENT": {
      const { id, ...rest } = action.payload;
      return {
        ...state,
        clients: state.clients.map((c) => (c.id === id ? { ...c, ...rest } : c)),
      };
    }
    case "REMOVE_CLIENT": {
      const id = action.payload;
      return {
        ...state,
        clients: state.clients.filter((c) => c.id !== id),
        deals: state.deals.filter((d) => d.clientId !== id),
        tasks: state.tasks.map((t) =>
          t.clientId === id ? { ...t, clientId: null } : t
        ),
      };
    }
    case "ADD_DEAL": {
      const id = nextNumericId(state.deals, "d");
      const deal = {
        ...action.payload,
        id,
        updatedAt: Date.now(),
      };
      const act = {
        id: nextNumericId(state.activities, "a"),
        type: "deal",
        message: `Novo negócio: ${deal.title}`,
        at: Date.now(),
        meta: { dealId: id },
      };
      return {
        ...state,
        deals: [deal, ...state.deals],
        activities: [act, ...state.activities].slice(0, 80),
      };
    }
    case "UPDATE_DEAL_STAGE": {
      const { id, stage } = action.payload;
      const deal = state.deals.find((d) => d.id === id);
      const act = deal
        ? {
            id: nextNumericId(state.activities, "a"),
            type: "deal",
            message: `Estágio atualizado: ${deal.title}`,
            at: Date.now(),
            meta: { dealId: id, stage },
          }
        : null;
      return {
        ...state,
        deals: state.deals.map((d) =>
          d.id === id ? { ...d, stage, updatedAt: Date.now() } : d
        ),
        activities: act
          ? [act, ...state.activities].slice(0, 80)
          : state.activities,
      };
    }
    case "REMOVE_DEAL":
      return {
        ...state,
        deals: state.deals.filter((d) => d.id !== action.payload),
        tasks: state.tasks.map((t) =>
          t.dealId === action.payload ? { ...t, dealId: null } : t
        ),
      };
    case "ADD_TASK": {
      const id = nextNumericId(state.tasks, "t");
      return {
        ...state,
        tasks: [{ ...action.payload, id, done: false }, ...state.tasks],
      };
    }
    case "TOGGLE_TASK":
      return {
        ...state,
        tasks: state.tasks.map((t) =>
          t.id === action.payload ? { ...t, done: !t.done } : t
        ),
      };
    case "REMOVE_TASK":
      return {
        ...state,
        tasks: state.tasks.filter((t) => t.id !== action.payload),
      };
    case "RESET_DEMO":
      return createInitialState();
    default:
      return state;
  }
}

function loadStored() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.clients)) return null;
    return parsed;
  } catch {
    return null;
  }
}

const CrmContext = createContext(null);

function getInitialState() {
  const stored = loadStored();
  if (!stored) return createInitialState();
  const base = createInitialState();
  return {
    clients: Array.isArray(stored.clients) ? stored.clients : base.clients,
    deals: Array.isArray(stored.deals) ? stored.deals : base.deals,
    tasks: Array.isArray(stored.tasks) ? stored.tasks : base.tasks,
    activities: Array.isArray(stored.activities) ? stored.activities : base.activities,
  };
}

export function CrmProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, getInitialState);

  useEffect(() => {
    const { clients, deals, tasks, activities } = state;
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ clients, deals, tasks, activities })
    );
  }, [state]);

  const addClient = useCallback((payload) => dispatch({ type: "ADD_CLIENT", payload }), []);
  const updateClient = useCallback(
    (payload) => dispatch({ type: "UPDATE_CLIENT", payload }),
    []
  );
  const removeClient = useCallback((id) => dispatch({ type: "REMOVE_CLIENT", payload: id }), []);
  const addDeal = useCallback((payload) => dispatch({ type: "ADD_DEAL", payload }), []);
  const updateDealStage = useCallback(
    (id, stage) => dispatch({ type: "UPDATE_DEAL_STAGE", payload: { id, stage } }),
    []
  );
  const removeDeal = useCallback((id) => dispatch({ type: "REMOVE_DEAL", payload: id }), []);
  const addTask = useCallback((payload) => dispatch({ type: "ADD_TASK", payload }), []);
  const toggleTask = useCallback((id) => dispatch({ type: "TOGGLE_TASK", payload: id }), []);
  const removeTask = useCallback((id) => dispatch({ type: "REMOVE_TASK", payload: id }), []);
  const restoreInitialState = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    dispatch({ type: "RESET_DEMO" });
  }, []);

  const importState = useCallback((data) => {
    if (!data || !Array.isArray(data.clients)) return false;
    dispatch({
      type: "HYDRATE",
      payload: {
        clients: data.clients,
        deals: Array.isArray(data.deals) ? data.deals : [],
        tasks: Array.isArray(data.tasks) ? data.tasks : [],
        activities: Array.isArray(data.activities) ? data.activities : [],
      },
    });
    return true;
  }, []);

  const value = useMemo(
    () => ({
      ...state,
      addClient,
      updateClient,
      removeClient,
      addDeal,
      updateDealStage,
      removeDeal,
      addTask,
      toggleTask,
      removeTask,
      restoreInitialState,
      importState,
    }),
    [
      state,
      addClient,
      updateClient,
      removeClient,
      addDeal,
      updateDealStage,
      removeDeal,
      addTask,
      toggleTask,
      removeTask,
      restoreInitialState,
      importState,
    ]
  );

  return <CrmContext.Provider value={value}>{children}</CrmContext.Provider>;
}

export function useCrm() {
  const ctx = useContext(CrmContext);
  if (!ctx) throw new Error("useCrm deve ser usado dentro de CrmProvider");
  return ctx;
}
