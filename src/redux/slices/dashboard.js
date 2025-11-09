import { rtkQApi } from "../rtkQApi";

const appointmentsApiSlice = rtkQApi.injectEndpoints({
  endpoints: (builder) => ({
    totalAppointments: builder.query({
      query: ({ year, month, week, day }) => ({
        url: `dashboard/patient/totalAppointment/get?year=${year}&month=${month}&week=${week}&day=${day}`,
        method: "GET",
      }),
    }),

  }),
});

export const {
  useTotalAppointmentsQuery,
} = appointmentsApiSlice;
