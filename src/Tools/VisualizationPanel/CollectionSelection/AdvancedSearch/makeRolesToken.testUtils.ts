// Test-only helper. Builds a decode-only JWT (header.payload.signature) whose realm_access.roles is
// `roles`. jwtDecode only base64url-decodes the payload segment, so the signature can be a
// placeholder. Shared by the CCM access-rights tests (ccmProductTypeAccessRightsConfig.test.js,
// ProductInfoUtils.test.js) so the role-token fixture is defined once.
export const makeRolesToken = (roles: string[]): string => {
  const base64url = (obj: object): string => Buffer.from(JSON.stringify(obj)).toString('base64url');
  return `${base64url({ alg: 'none', typ: 'JWT' })}.${base64url({ realm_access: { roles } })}.signature`;
};
