const redux = require('redux');

// reducer function to manage state.
const counterReducer = (state = { counter: 0 }, action) => {
    if (action.type === "INCREMENT") {
        return {
            counter: state.counter + 1
        }
    }
    if (action.type === "DECREMENT") {
        return {
            counter: state.counter - 1
        }
    }
    return state;
}

// creating store and passing reducer function to it.
const store = redux.legacy_createStore(counterReducer);

// subscriber function to listen to state changes.
const counterSubscriber = () => {
    const latestState = store.getState(); // gives latest state after update.
    console.log(latestState);
}

// listening to state changes by subscribing to the store.
store.subscribe(counterSubscriber);


// dispatch function is used to send action to the reducer.
// an action is an object that must have a type property.
console.log(store.getState());

console.log("Incrementing...");
store.dispatch({ type: "INCREMENT" });

console.log("Decrementing...");
store.dispatch({ type: "DECREMENT" });
store.dispatch({ type: "DECREMENT" });