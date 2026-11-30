import LocalizedCouponsPage from '../components/CouponsContent';

// English /coupons shares the same component (and data) as /ro|es|it/coupons
export default function CouponsPage() {
    return <LocalizedCouponsPage lang="en" />;
}
