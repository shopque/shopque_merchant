import RequestDetailsPage from '@/shared/components/Comp/Requests/Details';

export default function RequestDetails({ params }) {
  
  return <RequestDetailsPage requestId={params.id} />;
}
