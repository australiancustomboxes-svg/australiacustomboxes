import React from "react";
import type { Metadata } from "next";
import PolicyPageLayout from "@/components/policy/PolicyPageLayout";
import { POLICY_DOCUMENTS } from "@/config/policyPagesData";

const policy = POLICY_DOCUMENTS.shipping;

export const metadata: Metadata = {
  title: { absolute: policy.metaTitle },
  description: policy.metaDescription,
  alternates: { canonical: policy.canonicalUrl },
};

export default function ShippingPolicyPage() {
  return <PolicyPageLayout policy={policy} />;
}
