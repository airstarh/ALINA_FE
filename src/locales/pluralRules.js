export default {
  ru(choice, size)
  {
    const n = Math.abs(choice);

    if (size === 2) return n === 1 ? 0 : 1;

    const offset = size === 4 ? 1 : 0;

    if (n === 0 && offset) return 0;

    const last = n % 10;

    if (n % 100 >= 11 && n % 100 <= 14) return offset + 2;

    if (last === 1) return offset;

    if (last >= 2 && last <= 4) return offset + 1;
    return offset + 2;
  },
};
