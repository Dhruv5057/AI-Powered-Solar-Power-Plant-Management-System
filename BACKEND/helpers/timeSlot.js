export const getSlotStart = (timestamp) => {
    const slotDuration = 15 * 60 * 1000;

    return new Date(
        Math.floor(timestamp.getTime() / slotDuration)
        * slotDuration
    );
};

