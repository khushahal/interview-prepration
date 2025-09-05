Function.prototype.myBind = function(context, ...boundArgs) {
  if (typeof this !== 'function') {
    throw new TypeError('Function.prototype.bind - what is trying to be bound is not callable');
  }

  const self = this;
  return function(...args) {
    return self.apply(context, boundArgs.concat(args));
  };
};


