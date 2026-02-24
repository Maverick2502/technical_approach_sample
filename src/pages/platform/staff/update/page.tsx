import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router";

import { useLazyGetStaffByIdQuery, useUpdatesStaffMutation } from "../main/api/staffApi";
import type { UpdateStaffSchema } from "../main/models/formSchemas";
import { updateStaffSchema } from "../main/models/formSchemas";
import type { StaffItemI } from "../main/models/types";

import { zodResolver } from "@hookform/resolvers/zod";
import ROLES from "@shared/constants/roles";
import { Button } from "@shared/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@shared/ui/card";
import { Checkbox } from "@shared/ui/checkbox";
import { FormSkeleton } from "@shared/ui/components/customFormSkeleton/formSkeleton";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@shared/ui/form";
import { Input } from "@shared/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@shared/ui/select";
import { toast } from "sonner";

const UpdateStaffPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [getStaff, { data, isLoading: isLoadingStaff }] = useLazyGetStaffByIdQuery();
  const [updateStaff, { isLoading: isUpdating }] = useUpdatesStaffMutation();

  const form = useForm<UpdateStaffSchema>({
    resolver: zodResolver(updateStaffSchema),
    defaultValues: {
      email: "",
      full_name: "",
      is_active: true,
      role: "",
    },
  });

  useEffect(() => {
    if (id) getStaff(Number(id));
  }, [id, getStaff]);

  useEffect(() => {
    if (data?.payload) {
      const staffData = data.payload as StaffItemI;
      form.reset({
        email: staffData.email || "",
        full_name: staffData.full_name || "",
        is_active: staffData.is_active !== undefined ? staffData.is_active : true,
        role: staffData.role || "",
      });
    }
  }, [data, form]);

  const onSubmit = async (formData: UpdateStaffSchema) => {
    if (!id) return;
    try {
      const response = await updateStaff({ id, data: formData }).unwrap();
      toast.success(response.message || "Staff member successfully updated", { duration: 2000 });
      setTimeout(() => navigate(-1), 1000);
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong. Please try again!", { duration: 3000 });
    }
  };

  return (
    <Card className="mx-auto w-full min-w-[240px] max-w-4xl">
      <CardHeader>
        <CardTitle className="text-xl font-bold">Edit Staff Member</CardTitle>
        <CardDescription>Update staff member details</CardDescription>
      </CardHeader>

      <CardContent className="pt-6">
        {isLoadingStaff ? (
          <FormSkeleton />
        ) : (
          <Form {...form}>
            <form id="update-staff-form" onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <div className="space-y-4">
                <h3 className="border-b pb-2 text-lg font-medium">General Information</h3>
                <div className="max-w-sm space-y-4">
                  <FormField
                    control={form.control}
                    name="full_name"
                    render={({ field }) => (
                      <FormItem className="flex flex-col">
                        <FormLabel>Full Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Enter full name" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem className="flex flex-col">
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                          <Input type="email" placeholder="Enter email" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="border-b pb-2 text-lg font-medium">Role</h3>
                <div className="max-w-sm">
                  <FormField
                    control={form.control}
                    name="role"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Select Role</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select role" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value={ROLES.ADMIN}>Administrator</SelectItem>
                            <SelectItem value={ROLES.MANAGER}>Manager</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>

              <div className="border-t pt-4">
                <FormField
                  control={form.control}
                  name="is_active"
                  render={({ field }) => (
                    <FormItem className="flex items-start space-x-3 space-y-0">
                      <FormControl>
                        <Checkbox checked={field.value} onCheckedChange={field.onChange} className="mt-1" />
                      </FormControl>
                      <div className="space-y-1 leading-none">
                        <FormLabel>Active Account</FormLabel>
                        <FormDescription className="text-sm">Enable / disable system access</FormDescription>
                      </div>
                    </FormItem>
                  )}
                />
              </div>

              <div className="flex justify-end space-x-4 border-t pt-4">
                <Button type="button" variant="outline" onClick={() => navigate(-1)} className="min-w-24">
                  Back
                </Button>
                <Button type="submit" disabled={isUpdating} isLoading={isUpdating} className="min-w-24">
                  Save
                </Button>
              </div>
            </form>
          </Form>
        )}
      </CardContent>
    </Card>
  );
};

export default UpdateStaffPage;
