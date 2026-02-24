import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";

import { useCreatesStaffMutation } from "../main/api/staffApi";
import type { CreateStaffSchema } from "../main/models/formSchemas";
import { createStaffSchema } from "../main/models/formSchemas";

import { zodResolver } from "@hookform/resolvers/zod";
import ROLES from "@shared/constants/roles";
import { Button } from "@shared/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@shared/ui/card";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@shared/ui/form";
import { Checkbox } from "@shared/ui/checkbox";
import { Input } from "@shared/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@shared/ui/select";
import { toast } from "sonner";

const CreateStaffPage = () => {
  const navigate = useNavigate();
  const [createStaff, { isLoading }] = useCreatesStaffMutation();

  const form = useForm<CreateStaffSchema>({
    resolver: zodResolver(createStaffSchema),
    defaultValues: {
      email: "",
      full_name: "",
      is_active: true,
      role: "",
    },
  });

  const onSubmit = async (data: CreateStaffSchema) => {
    try {
      const response = await createStaff(data).unwrap();
      toast.success(response.message || "Staff member successfully added", { duration: 2000 });
      form.reset();
      setTimeout(() => navigate(-1), 1000);
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong. Please try again!", { duration: 3000 });
    }
  };

  return (
    <Card className="mx-auto w-full min-w-[240px] max-w-4xl">
      <CardHeader>
        <CardTitle className="text-xl font-bold">Add Staff Member</CardTitle>
        <CardDescription>Fill in the form to create a new staff member</CardDescription>
      </CardHeader>

      <CardContent className="pt-6">
        <Form {...form}>
          <form id="create-staff-form" onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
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
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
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
              <Button type="submit" disabled={isLoading} isLoading={isLoading} className="min-w-24">
                Add
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
};

export default CreateStaffPage;
