import React, { useEffect, useReducer } from "react";
import { createContext } from "react";
import { useNavigate } from "react-router-dom";
import { createInitialState, reducer, saveTasks } from "./task_reducer";

// eslint-disable-next-line react-refresh/only-export-components
export const context = createContext();

const TaskProvider = ({ children }) => {
  const navigate = useNavigate();
  const [state, dispatch] = useReducer(reducer, undefined, createInitialState);
  useEffect(() => saveTasks(state.list), [state.list]);
  const handleOnDelete = (id) => {
    dispatch({
      type: "DELETE-ITEM",
      payload: {
        id,
      },
    });
  };
  const setSubject = (value) => {
    dispatch({
      type: "SET-SUBJECT",
      payload: value,
    });
  };
  const setDescription = (value) => {
    dispatch({
      type: "SET-DESCRIPTION",
      payload: value,
    });
  };
  const getItem = (id) => {
    const founditem = state.list.find((item) => item.id === Number(id));
    return founditem;
  };

  const handleOnSubmit = (event) => {
    event.preventDefault();
    if (!state.subject.trim() || !state.description.trim()) return;
    dispatch({
      type: "NEW-ITEM",
      payload: {
        subject: state.subject,
        description: state.description,
      },
    });
    navigate("/");
  };

  return (
    <>
      <context.Provider
        value={{
          list: state.list,
          handleOnDelete,
          handleOnSubmit,
          subject: state.subject,
          description: state.description,
          setDescription,
          setSubject,
          getItem,
        }}
      >
        {children}
      </context.Provider>
    </>
  );
};
export default TaskProvider;
