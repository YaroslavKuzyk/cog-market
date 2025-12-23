<template>
  <div class="flex flex-col gap-2 w-full items-center">
    <Card class="w-full sm:max-w-md mb-2">
      <CardHeader>
        <CardTitle>Вхід</CardTitle>
        <CardDescription> Увійдіть в свій аккаунт </CardDescription>
      </CardHeader>
      <CardContent>
        <form id="form-vee-demo" @submit="onSubmit">
          <FieldGroup>
            <VeeField v-slot="{ field, errors }" name="email">
              <Field :data-invalid="!!errors.length">
                <FieldLabel for="form-vee-demo-email"> Email </FieldLabel>
                <Input
                  v-bind="field"
                  placeholder="Email"
                  :aria-invalid="!!errors.length"
                />
                <FieldError v-if="errors.length">{{ errors[0] }}</FieldError>
              </Field>
            </VeeField>
            <VeeField v-slot="{ field, errors }" name="password">
              <Field :data-invalid="!!errors.length">
                <FieldLabel for="form-vee-demo-password"> Пароль </FieldLabel>
                <PasswordInput
                  v-bind="field"
                  placeholder="Пароль"
                  :aria-invalid="!!errors.length"
                />
                <FieldError v-if="errors.length">{{ errors[0] }}</FieldError>
              </Field>
            </VeeField>
            <FieldDescription>
              <RouterLink to="/reset-password"> Забули пароль? </RouterLink>
            </FieldDescription>
          </FieldGroup>
        </form>
      </CardContent>
      <CardFooter class="flex flex-col gap-2">
        <Field orientation="horizontal" class="flex justify-end">
          <Button type="button" variant="outline" @click="resetForm">
            Скасувати
          </Button>
          <Button type="submit" form="form-vee-demo"> Увійти </Button>
        </Field>
      </CardFooter>
    </Card>
    <FieldDescription>
      Немає аккаунту?
      <RouterLink to="/register"> Зареєструватися </RouterLink>
    </FieldDescription>
  </div>
</template>

<script setup lang="ts">
import { toTypedSchema } from "@vee-validate/zod";
import { useForm, Field as VeeField } from "vee-validate";
import { useRouter } from "vue-router";
import { toast } from "vue-sonner";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { PasswordInput } from "@/components/ui/password-input";
import { useAuthService } from "@/composables/services/useAuthService";

const router = useRouter();
const { login, error } = useAuthService();

const formSchema = toTypedSchema(
  z.object({
    email: z.string().email("Не коректний email"),
    password: z
      .string()
      .min(8, "Пароль повинен містити не менше 8 символів")
      .max(32, "Пароль повинен містити не більше 32 символів"),
  })
);
const { handleSubmit, resetForm } = useForm({
  validationSchema: formSchema,
  initialValues: {
    email: "",
    password: "",
  },
});
const onSubmit = handleSubmit(async (data) => {
  try {
    await login(data);
    toast.success("Успішний вхід!");
    router.push("/");
  } catch {
    toast.error("Помилка входу", {
      description: error.value?.message || "Спробуйте ще раз",
    });
  }
});
</script>
