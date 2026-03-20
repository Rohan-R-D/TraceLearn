import { useMutation } from '@tanstack/react-query';
import { submitCode } from '../api/submissions';
import { useSessionStore } from '../../store/sessionStore';

export const useSubmission = () => {
  const setSubmissionResult = useSessionStore((state) => state.setSubmissionResult);

  return useMutation({
    mutationFn: submitCode,
    onSuccess: (data) => {
      setSubmissionResult(data);
    },
  });
};
