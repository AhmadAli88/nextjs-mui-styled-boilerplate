"use client";

import { useSession } from "next-auth/react";

import AdminDashboard from "./admin/page";
import DoctorDashboard from "./doctor/page";
import PatientDashboard from "./patient/page";
import { USER_ROLE } from "@/config";
import SupplierDashboard from "./suppliers/page";

export default function DahboardDummy() {
  const session = useSession();
  let userData = session?.data?.user?.user || session?.data?.user;

  // Get roleId from multiple possible sources
  // const roleId = userData?.roleId || userData?.role;

  // Debug logging
  console.log("session data:", session?.data);
  console.log("userData:", userData);
  // console.log("resolved roleId:", roleId);
  console.log("USER_ROLE:", USER_ROLE);
  console.log("userData.roleId:", userData?.roleId);
  console.log("userData.role:", userData?.role);
  console.log("USER_ROLE.supplier:", USER_ROLE.supplier);
  console.log("Comparison result:", userData?.roleId === USER_ROLE.supplier);
  // console.log("Comparison results:", {
  //   admin: roleId === USER_ROLE.admin,
  //   doctor: roleId === USER_ROLE.doctor,
  //   patient: roleId === USER_ROLE.patient,
  //   supplier: roleId === USER_ROLE.supplier,
  // });

  return (
    <>
      {/* {roleId === USER_ROLE.admin && <AdminDashboard />}
      {roleId === USER_ROLE.doctor && <DoctorDashboard />}
      {roleId === USER_ROLE.patient && <PatientDashboard />}
      {roleId === USER_ROLE.supplier && <SupplierDashboard />} */}
      {userData?.roleId === USER_ROLE.admin && <AdminDashboard />}
      {userData?.roleId === USER_ROLE.doctor && <DoctorDashboard />}
      {userData?.roleId === USER_ROLE.patient && <PatientDashboard />}
      {userData?.roleId === USER_ROLE.supplier && <SupplierDashboard />}
    </>
  );
}
