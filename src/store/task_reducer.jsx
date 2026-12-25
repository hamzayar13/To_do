const STORAGE_KEY = "to-do.tasks";

const isTask = (item) =>
  item &&
  typeof item.id === "number" &&
  typeof item.subject === "string" &&
  typeof item.description === "string";

// Storage can be blocked, full, or hold something unexpected: the app still works then.
const loadTasks = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved.filter(isTask) : [];
  } catch {
    return [];
  }
};

export const saveTasks = (list) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch {
    // Nothing to do: tasks stay in memory for this visit.
  }
};

export const createInitialState = () => ({
  list: loadTasks(),
  subject: "",
  description: "",
});
export const reducer = (state, action) => {
  switch (action.type) {
    case "NEW-ITEM": {
      const { subject, description } = action.payload;
      if (subject.trim() === "" || description.trim() === "") return state;

      const newItem = {
        id: Date.now() + Math.random(),
        subject,
        description,
      };
      return {
        ...state,
        list: [...state.list, newItem],
        subject: "",
        description: "",
      };
    }
    case "DELETE-ITEM": {
      return {
        ...state,
        list: state.list.filter((item) => {
          return item.id !== action.payload.id;
        }),
      };
    }
    case "SET-SUBJECT": {
      return {
        ...state,
        subject: action.payload,
      };
    }
    case "SET-DESCRIPTION": {
      return {
        ...state,
        description: action.payload,
      };
    }
    default:
      return state;
  }
};
