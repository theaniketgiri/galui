import React from 'react';

export function mergeRefs<T>(...refs: Array<React.Ref<T> | undefined>) {
  return (value: T | null) => {
    refs.forEach((ref) => {
      if (typeof ref === 'function') {
        ref(value);
      } else if (ref && 'current' in ref) {
        // @ts-expect-error - readonly current in types
        ref.current = value;
      }
    });
  };
}


