import moment from "moment";

export const getUpcomingBirthdays = (users: any[]) => {
  const tomorrow = moment().add(1, "day").format("MM-DD");

  return users.filter(
    (u) => moment(u.dob).format("MM-DD") === tomorrow
  );
};
